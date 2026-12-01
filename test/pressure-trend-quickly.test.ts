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
