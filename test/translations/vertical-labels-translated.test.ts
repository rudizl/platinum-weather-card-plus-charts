import { describe, it, expect } from 'vitest';
import '../../src/platinum-weather-card';
import { TRANSLATIONS } from '../../src/translations';
import { makeHass, makeForecast, baseConfig, renderCard } from '../helpers';

// #106: the days down said "Chance of rain" and "Possible rain" in English whatever the card's language. They are card
// translations now, in every language, for a weather entity and for per-day sensors.

type St = { state: string; attributes?: Record<string, unknown> };
const W = 'weather.home';
const languages = Object.keys(TRANSLATIONS);
const vertical = { section_order: ['daily_forecast'], daily_forecast_layout: 'vertical', daily_forecast_days: 3, show_section_daily_forecast: true };
const states = (): Record<string, St> => {
  const st: Record<string, St> = { [W]: { state: 'cloudy', attributes: { temperature: 12, supported_features: 3, precipitation_unit: 'mm' } } };
  for (let i = 1; i <= 3; i++) {
    st[`sensor.pop_${i}`] = { state: String(10 * i) };
    st[`sensor.pos_${i}`] = { state: String(i), attributes: { unit_of_measurement: 'mm' } };
  }
  return st;
};
async function labels(config: Record<string, unknown>) {
  const el = (await renderCard(baseConfig(config as never), makeHass(states(), { forecast: makeForecast(6, 0) } as never))) as HTMLElement;
  return [...(el.shadowRoot?.querySelectorAll('.daily-forecast-vert-section .f-label') ?? [])].map((e) => (e.textContent ?? '').trim());
}

describe('the labels of the days down (#106)', () => {
  it('has both texts in every language, and only English says them in English', () => {
    for (const lang of languages) {
      const card = TRANSLATIONS[lang].card;
      expect(card.forecast_chance_of_rain, lang).toBeTruthy();
      expect(card.forecast_possible_rain, lang).toBeTruthy();
      if (lang !== 'en') {
        expect(card.forecast_chance_of_rain, lang).not.toBe('Chance of rain');
        expect(card.forecast_possible_rain, lang).not.toBe('Possible rain');
      }
    }
  });
  it('says the chance of rain with the words the editor uses for it', () => {
    for (const lang of languages) {
      expect(TRANSLATIONS[lang].card.forecast_chance_of_rain, lang).toBe(TRANSLATIONS[lang].editor.slot_opt_pop);
    }
  });
  for (const lang of languages) {
    it(`is in ${lang}, from a weather entity and from per-day sensors`, async () => {
      const { forecast_chance_of_rain: pop, forecast_possible_rain: pos } = TRANSLATIONS[lang].card;
      const fromWeather = await labels({ ...vertical, weather_entity: W, option_locale: lang });
      expect(fromWeather).toEqual([pop, pos, pop, pos, pop, pos]);
      const fromSensors = await labels({ ...vertical, weather_entity: W, option_locale: lang, entity_forecast_icon_1: W, entity_pop_1: 'sensor.pop_1', entity_pos_1: 'sensor.pos_1' });
      expect(fromSensors).toEqual([pop, pos, pop, pos, pop, pos]);
    });
  }
});
