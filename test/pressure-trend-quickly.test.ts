import { describe, it, expect } from 'vitest';
import '../src/platinum-weather-card';
import { makeHass, baseConfig, renderCard } from './helpers';

// entity_pressure_trend takes a trend in words as well as a number. A sensor with device_class enum (the pressure trend of a weather
// station integration, for one) has five words, not three: rising_quickly, rising, steady, falling, falling_quickly. The card knew the
// three in the middle, so with the barometer rising or falling quickly, which is when the trend matters most, the pressure slot drew no
// arrow at all and Zambretti took the pressure for steady.

type El = HTMLElement & Record<string, any>;
function card(state: string, attributes: Record<string, unknown> = { device_class: 'enum' }): El {
  const el = document.createElement('platinum-weather-card-plus-charts') as El;
  el.setConfig(baseConfig({ entity_pressure: 'sensor.p', entity_pressure_trend: 'sensor.trend', option_local_forecast: true }));
  el.hass = makeHass({
    'sensor.p': { state: '1005', attributes: { unit_of_measurement: 'hPa' } },
    'sensor.trend': { state, attributes },
  }, { config: { latitude: undefined, longitude: undefined } });   // no tide removed: the words alone
  return el;
}
const number = (state: string) => card(state, { unit_of_measurement: 'hPa/h' });

describe('a pressure trend in five words', () => {
  it.each([
    ['rising_quickly', 'rising'], ['falling_quickly', 'falling'],
    ['rising', 'rising'], ['falling', 'falling'], ['steady', 'steady'],
    ['Rising quickly', 'rising'], ['falling-quickly', 'falling'],
  ])('%s: the arrow is %s', (state, expected) => {
    expect(card(state).pressureTrend).toBe(expected);
  });

  it('a word the card does not know still draws no arrow', () => {
    expect(card('unknown').pressureTrend).toBeNull();
    expect(card('sideways').pressureTrend).toBeNull();
  });

  it('the pressure slot draws the arrow up for rising_quickly and down for falling_quickly', async () => {
    for (const [state, icon] of [['rising_quickly', 'mdi:arrow-top-right-thin'], ['falling_quickly', 'mdi:arrow-bottom-right-thin']]) {
      const el = (await renderCard(baseConfig({ section_order: ['overview', 'slots'], slot_l1: 'pressure', entity_pressure: 'sensor.p',
        entity_pressure_trend: 'sensor.trend' } as never), makeHass({
        'sensor.p': { state: '1005', attributes: { unit_of_measurement: 'hPa' } },
        'sensor.trend': { state, attributes: { device_class: 'enum' } },
      }))) as HTMLElement;
      const arrow = el.shadowRoot?.querySelector('[data-slot="pressure"] .pressure-trend ha-icon');
      expect(arrow?.getAttribute('icon'), state).toBe(icon);
    }
  });

  it('Zambretti reads rising_quickly as +0.5 hPa/h and falling_quickly as -0.5', () => {
    expect(card('rising_quickly').localForecastText).not.toBeNull();
    expect(card('rising_quickly').localForecastText).toBe(number('0.5').localForecastText);
    expect(card('falling_quickly').localForecastText).toBe(number('-0.5').localForecastText);
    // the two are forecasts of their own: not the steady one, and not each other's
    const steady = card('steady').localForecastText;
    expect(card('rising_quickly').localForecastText).not.toBe(steady);
    expect(card('falling_quickly').localForecastText).not.toBe(steady);
    expect(card('rising_quickly').localForecastText).not.toBe(card('falling_quickly').localForecastText);
  });

  it('rising and falling stay at 0.2 hPa/h, as they were', () => {
    expect(card('rising').localForecastText).toBe(number('0.2').localForecastText);
    expect(card('falling').localForecastText).toBe(number('-0.2').localForecastText);
    expect(card('steady').localForecastText).toBe(number('0').localForecastText);
  });

  it('a number is still read as a number', () => {
    expect(number('-0.6').pressureTrend).toBe('falling');
    expect(number('0.02').pressureTrend).toBe('steady');
  });
});

// Sager took only a number from entity_pressure_trend: with a trend in words it was handed 0, a steady barometer, whatever the word.
// The two local forecasts now read the trend from one place, so the same state is the same hPa per hour for both.
describe('a pressure trend in words, for Sager as for Zambretti', () => {
  it.each([
    ['rising_quickly', 0.5], ['rising', 0.2], ['steady', 0], ['falling', -0.2], ['falling_quickly', -0.5],
  ])('%s is %f hPa/h for Sager', (state, hpa) => {
    expect(card(state).pressureTrendHpaPerHour).toBeCloseTo(hpa, 6);
  });

  it('the same state is the same trend for both: Sager\'s figure, given to Zambretti as a number, is Zambretti\'s forecast', () => {
    for (const state of ['rising_quickly', 'rising', 'steady', 'falling', 'falling_quickly']) {
      const sager = card(state).pressureTrendHpaPerHour as number;
      expect(sager, state).not.toBeNull();
      expect(card(state).localForecastText, state).toBe(number(String(sager)).localForecastText);
    }
  });

  it('a word the card does not know is no trend for Sager, as a sensor that is unknown', () => {
    expect(card('sideways').pressureTrendHpaPerHour).toBeNull();
    expect(card('unknown').pressureTrendHpaPerHour).toBeNull();
  });

  it('a number is the number, for both', () => {
    expect(number('-1.6').pressureTrendHpaPerHour).toBeCloseTo(-1.6, 6);
  });
});

