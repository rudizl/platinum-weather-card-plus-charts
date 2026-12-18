import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { join } from 'path';
import '../../src/platinum-weather-card';
import { TRANSLATIONS } from '../../src/translations';
import { makeHass, makeForecast, baseConfig, renderCard } from '../helpers';

// temp_maximums and temp_minimums said "Obs Max 18°C (Fore 20°C)". A slot is half a card, about 160 px, and in Home Assistant with the
// Bulgarian texts the content was 241 px wide: it was cut after "(Пр", so the forecast figure, the one thing the brackets are for, was never
// seen, and the text of the left slot ran up to the icon of the right one. The slots now say "Max 18°C (20°)" in every language: a short
// label, the measured figure with its unit, and the forecast in brackets, smaller and paler, with a degree sign. What the two figures are
// is in the tooltip.

const STATES = {
  'weather.test': { state: 'sunny', attributes: { temperature: 21, friendly_name: 'Test' } },
  'sensor.obs_max': { state: '18.4', attributes: { unit_of_measurement: '°C' } },
  'sensor.obs_min': { state: '-3.2', attributes: { unit_of_measurement: '°C' } },
};
const CONFIG = { section_order: ['overview', 'slots'], slot_l1: 'temp_minimums', slot_r1: 'temp_maximums', weather_entity: 'weather.test',
  entity_observed_max: 'sensor.obs_max', entity_observed_min: 'sensor.obs_min' };

async function card(language = 'en', config: Record<string, unknown> = {}, states: Record<string, { state: string; attributes?: Record<string, unknown> }> = STATES) {
  const hass = makeHass(states, { forecast: makeForecast(5) });
  (hass as unknown as { locale: { language: string } }).locale = { language };
  (hass as unknown as { language: string }).language = language;
  return (await renderCard(baseConfig({ ...CONFIG, ...config } as never), hass)) as HTMLElement;
}
const slot = (el: HTMLElement, name: string) => el.shadowRoot?.querySelector(`[data-slot="${name}"]`) as HTMLElement;
const whole = (el: HTMLElement, name: string) => (slot(el, name).textContent ?? '').replace(/\s+/g, ' ').trim();
const cardTexts = (language: string) => (TRANSLATIONS as unknown as Record<string, { card: Record<string, string> }>)[language].card;

describe('temp_maximums and temp_minimums: the short form', () => {
  it('label, measured figure with its unit, forecast in brackets with a degree sign', async () => {
    const el = await card();
    expect(whole(el, 'temp_maximums')).toBe('Max 18°C (20°)');
    expect(whole(el, 'temp_minimums')).toBe('Min -3°C (10°)');
  });

  it('in Bulgarian: "Макс." and "Мин.", without "Набл." and "Прогноза"', async () => {
    const el = await card('bg');
    expect(whole(el, 'temp_maximums')).toBe('Макс. 18°C (20°)');
    expect(whole(el, 'temp_minimums')).toBe('Мин. -3°C (10°)');
  });

  // The forecast in the brackets is to the degree whatever option_today_temperature_decimals says: "(-4,0°)" promised a precision a
  // forecast does not have, and took room in a narrow slot. The measured figure follows the option, as do forecast_max and forecast_min.
  it('with decimals asked for: the measured figure has one, the forecast in the brackets has none', async () => {
    const el = await card('bg', { option_today_temperature_decimals: true });
    expect(whole(el, 'temp_minimums')).toBe('Мин. -3,2°C (10°)');
    expect(whole(el, 'temp_maximums')).toBe('Макс. 18,4°C (20°)');
  });

  it('a forecast with decimals is rounded to the degree, below zero too', async () => {
    const day = new Date(); day.setHours(12, 0, 0, 0);
    const forecast = [{ datetime: day.toISOString(), condition: 'cloudy', temperature: -1.6, templow: -3.6 }, ...makeForecast(2, 1)];
    const hass = makeHass(STATES, { forecast });
    for (const decimals of [true, false]) {
      const el = (await renderCard(baseConfig({ ...CONFIG, forecast_type: 'daily', slot_l2: 'forecast_min', slot_r2: 'forecast_max',
        option_today_temperature_decimals: decimals } as never), hass)) as HTMLElement;
      expect(whole(el, 'temp_maximums')).toMatch(/\(-2°\)$/);
      expect(whole(el, 'temp_minimums')).toMatch(/\(-4°\)$/);
      // forecast_max and forecast_min still follow the option
      expect(slot(el, 'forecast_max').querySelector('.forecast-max-text')?.textContent?.trim()).toBe(decimals ? '-1.6' : '-2');
      expect(slot(el, 'forecast_min').querySelector('.forecast-min-text')?.textContent?.trim()).toBe(decimals ? '-3.6' : '-4');
    }
  });

  it('a forecast sensor with decimals: the brackets round it', async () => {
    const el = await card('en', { weather_entity: undefined, entity_forecast_max: 'sensor.fc', entity_forecast_min: 'sensor.fc', option_today_temperature_decimals: true },
      { ...STATES, 'sensor.fc': { state: '21.5' } });
    expect(whole(el, 'temp_maximums')).toBe('Max 18.4°C (22°)');
  });

  it('the forecast is the smaller, paler part, and the part that gives way when the slot is narrow', async () => {
    const el = await card();
    const forecast = slot(el, 'temp_maximums').querySelector('.slot-forecast') as HTMLElement;
    expect(forecast.textContent?.replace(/\s+/g, ' ').trim()).toBe('(20°)');
    expect(forecast.classList.contains('trim')).toBe(true);
    const css = readFileSync(join(__dirname, '..', '..', 'src', 'platinum-weather-card.ts'), 'utf8');
    const rule = css.match(/\.slot-forecast \{([^}]*)\}/)?.[1] ?? '';
    expect(rule).toMatch(/font-size:\s*0\.\d+em/);
    expect(rule).toMatch(/opacity:\s*0\.\d+/);
    // .trim: it shrinks with an ellipsis instead of running under the next slot
    expect(css).toMatch(/\.slot-list \.slot-text\.trim \{[^}]*flex:\s*0 1 auto[^}]*overflow:\s*hidden[^}]*text-overflow:\s*ellipsis/);
  });

  it('the tooltip says what the two figures are', async () => {
    const el = await card('bg');
    expect(slot(el, 'temp_maximums').getAttribute('title')).toBe('Измерен максимум днес, в скобите е прогнозата');
    expect(slot(el, 'temp_minimums').getAttribute('title')).toBe('Измерен минимум днес, в скобите е прогнозата');
  });

  it('no forecast: dashes in the brackets and no degree sign', async () => {
    const el = await card('en', { weather_entity: undefined, entity_forecast_max: 'sensor.none', entity_forecast_min: 'sensor.none' });
    expect(whole(el, 'temp_maximums')).toBe('Max 18°C (---)');
  });

  for (const state of ['unknown', 'unavailable', '']) {
    it(`a measured sensor that is "${state}": dashes, not NaN`, async () => {
      const el = await card('en', {}, { ...STATES, 'sensor.obs_max': { state }, 'sensor.obs_min': { state } });
      expect(whole(el, 'temp_maximums')).toBe('Max --- (20°)');
      expect(whole(el, 'temp_minimums')).toBe('Min --- (10°)');
    });
  }
});

// jsdom lays nothing out, so the width is held by what decides it: the length of the label. Measured in Home Assistant with the built card,
// in slots 150 and 158 px wide, a wider case than can now occur ("Макс. -88,8°C (-88,8°)") is drawn whole in all fifteen languages, the forecast part not
// shortened. A label of five characters is the longest of them.
describe('temp_maximums and temp_minimums: the text fits a slot 160 px wide', () => {
  const WIDEST = '-88,8°C (-88°)';
  for (const language of Object.keys(TRANSLATIONS)) {
    it(`${language}: a label of five characters at most, and the old long form is gone`, async () => {
      const texts = cardTexts(language);
      expect(texts.temp_max_short.length).toBeLessThanOrEqual(5);
      expect(texts.temp_min_short.length).toBeLessThanOrEqual(5);
      expect(`${texts.temp_max_short} ${WIDEST}`.length).toBeLessThanOrEqual(22);
      expect(texts.temp_max_hint.length).toBeGreaterThan(10);
      expect(texts.temp_min_hint).not.toBe(texts.temp_max_hint);
      const el = await card(language);
      expect(whole(el, 'temp_maximums').startsWith(`${texts.temp_max_short} `)).toBe(true);
      expect(whole(el, 'temp_maximums')).not.toContain(texts.obs_max);
    });
  }
});
