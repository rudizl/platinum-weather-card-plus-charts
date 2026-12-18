import { describe, it, expect } from 'vitest';
import '../../src/platinum-weather-card';
import { makeHass, makeForecast, baseConfig, renderCard } from '../helpers';

// The slots temp_maximums and temp_minimums show the observed figure and, in brackets, the forecast one. They read entity_forecast_max and
// entity_forecast_min as the state of a sensor, whatever the entity was: with a weather entity there (which is what a card with only a
// weather_entity has, since the card fills the two keys in), the state is "sunny" and the slot said "NaN". forecast_max and forecast_min
// had the same two keys and read today from the forecast of the weather entity. Now the four slots take the figure from one place.

type Entry = Record<string, unknown>;
const at = (offset: number, hour: number): string => { const d = new Date(); d.setHours(hour, 0, 0, 0); d.setDate(d.getDate() + offset); return d.toISOString(); };

const WEATHER = { 'weather.test': { state: 'sunny', attributes: { temperature: 21, friendly_name: 'Test' } } };
const OBSERVED = {
  'sensor.obs_max': { state: '18.4', attributes: { unit_of_measurement: '°C' } },
  'sensor.obs_min': { state: '7.6', attributes: { unit_of_measurement: '°C' } },
};
const SLOTS = { slot_l1: 'temp_maximums', slot_l2: 'temp_minimums', slot_r1: 'forecast_max', slot_r2: 'forecast_min', slot_r3: 'popforecast' };

async function card(config: Record<string, unknown>, states: Record<string, { state: string; attributes?: Record<string, unknown> }>, forecast: Entry[] = makeForecast(5)) {
  return (await renderCard(baseConfig({ section_order: ['overview', 'slots'], ...SLOTS, ...config } as never), makeHass(states, { forecast }))) as HTMLElement;
}
const text = (el: HTMLElement, slot: string, cls: string) => (el.shadowRoot?.querySelector(`[data-slot="${slot}"] .${cls}`)?.textContent ?? '').replace(/\s+/g, ' ').trim();
const whole = (el: HTMLElement, slot: string) => (el.shadowRoot?.querySelector(`[data-slot="${slot}"]`)?.textContent ?? '').replace(/\s+/g, ' ').trim();
const figures = (el: HTMLElement) => ({
  maximums: text(el, 'temp_maximums', 'forecast-max-text'), minimums: text(el, 'temp_minimums', 'forecast-min-text'),
  max: text(el, 'forecast_max', 'forecast-max-text'), min: text(el, 'forecast_min', 'forecast-min-text'),
});
// the two slots say what forecast_max and forecast_min say, and none of the four says NaN
function agree(el: HTMLElement): void {
  const f = figures(el);
  expect(f.maximums).toBe(f.max);
  expect(f.minimums).toBe(f.min);
  for (const slot of Object.values(SLOTS)) expect(whole(el, slot)).not.toMatch(/NaN/);
}

describe('temp_maximums and temp_minimums, with the forecast keys on a weather entity', () => {
  it('a card with only a weather_entity: today’s high and low of the forecast, not NaN', async () => {
    const el = await card({ weather_entity: 'weather.test', entity_observed_max: 'sensor.obs_max', entity_observed_min: 'sensor.obs_min' }, { ...WEATHER, ...OBSERVED });
    expect(figures(el)).toEqual({ maximums: '20', minimums: '10', max: '20', min: '10' });
    expect(text(el, 'temp_maximums', 'observed-max-text')).toBe('18');
    expect(text(el, 'temp_minimums', 'observed-min-text')).toBe('8');
    agree(el);
  });

  it('the two keys written out as the weather entity', async () => {
    const el = await card({ weather_entity: 'weather.test', entity_forecast_max: 'weather.test', entity_forecast_min: 'weather.test',
      entity_observed_max: 'sensor.obs_max', entity_observed_min: 'sensor.obs_min' }, { ...WEATHER, ...OBSERVED });
    expect(figures(el)).toEqual({ maximums: '20', minimums: '10', max: '20', min: '10' });
    agree(el);
  });

  it('with decimals asked for', async () => {
    // (the card takes a forecast of three entries or more)
    const forecast: Entry[] = [{ datetime: at(0, 12), condition: 'sunny', temperature: 19.26, templow: 4.82 }, ...makeForecast(2, 1)];
    const el = await card({ weather_entity: 'weather.test', forecast_type: 'daily', option_today_temperature_decimals: true }, WEATHER, forecast);
    // the brackets of the two slots give the forecast to the degree; forecast_max and forecast_min keep the decimal
    expect(figures(el)).toEqual({ maximums: '19', minimums: '5', max: '19.3', min: '4.8' });
    for (const slot of Object.values(SLOTS)) expect(whole(el, slot)).not.toMatch(/NaN/);
  });

  it('a twice-daily forecast: the high from the day and the low from the night, as in forecast_max and forecast_min', async () => {
    const forecast: Entry[] = [
      { datetime: at(0, 9), is_daytime: true, condition: 'sunny', temperature: 20 },
      { datetime: at(0, 21), is_daytime: false, condition: 'rainy', temperature: 3 },
      { datetime: at(1, 9), is_daytime: true, condition: 'sunny', temperature: 22 },
    ];
    const el = await card({ weather_entity: 'weather.test', forecast_type: 'twice_daily' }, WEATHER, forecast);
    expect(figures(el)).toEqual({ maximums: '20', minimums: '3', max: '20', min: '3' });
    agree(el);
  });

  it('a forecast with no high and no low for today: dashes and no unit after them', async () => {
    const el = await card({ weather_entity: 'weather.test', forecast_type: 'daily', entity_observed_max: 'sensor.obs_max', entity_observed_min: 'sensor.obs_min' },
      { ...WEATHER, ...OBSERVED }, [{ datetime: at(0, 12), condition: 'sunny', precipitation_probability: 35 }, ...makeForecast(2, 1)]);
    expect(text(el, 'popforecast', 'pop-text')).toBe('35'); // the forecast has come
    expect(figures(el)).toEqual({ maximums: '---', minimums: '---', max: '---', min: '---' });
    expect(whole(el, 'temp_maximums')).toMatch(/18\s*°C\s*\(.*---\s*\)$/);
    expect(whole(el, 'temp_minimums')).toMatch(/8\s*°C\s*\(.*---\s*\)$/);
    agree(el);
  });
});

describe('temp_maximums and temp_minimums, with the forecast keys on sensors', () => {
  const SENSORS = { entity_forecast_max: 'sensor.fc_max', entity_forecast_min: 'sensor.fc_min', entity_observed_max: 'sensor.obs_max', entity_observed_min: 'sensor.obs_min' };

  it('the state of the sensor, as it was', async () => {
    const el = await card(SENSORS, { ...OBSERVED, 'sensor.fc_max': { state: '30' }, 'sensor.fc_min': { state: '14' } });
    expect(figures(el)).toEqual({ maximums: '30', minimums: '14', max: '30', min: '14' });
    expect(whole(el, 'temp_maximums')).toMatch(/18\s*°C\s*\(30°\)$/);
    agree(el);
  });

  it('a sensor beside a weather entity stays the sensor', async () => {
    const el = await card({ ...SENSORS, weather_entity: 'weather.test' }, { ...WEATHER, ...OBSERVED, 'sensor.fc_max': { state: '30' }, 'sensor.fc_min': { state: '14' } });
    expect(figures(el)).toEqual({ maximums: '30', minimums: '14', max: '30', min: '14' });
    agree(el);
  });

  for (const state of ['unknown', 'unavailable']) {
    it(`a sensor that is ${state}: dashes, not NaN`, async () => {
      const el = await card(SENSORS, { ...OBSERVED, 'sensor.fc_max': { state }, 'sensor.fc_min': { state } });
      expect(figures(el)).toEqual({ maximums: '---', minimums: '---', max: '---', min: '---' });
      agree(el);
    });
  }
});
