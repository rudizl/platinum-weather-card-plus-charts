import { describe, it, expect } from 'vitest';
import '../../src/platinum-weather-card';
import { makeHass, baseConfig, renderCard } from '../helpers';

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

  // The figures are those of the classes the sensor sorts a three-hour change into (WMO, as pws_wunderground applies it): steady under
  // 0.5 hPa, rising or falling to 2.0, quickly from there. Per hour: 0.4 for the middle of rising or falling, 1.0 for a quick one.
  it('Zambretti reads rising_quickly as +1.0 hPa/h and falling_quickly as -1.0', () => {
    expect(card('rising_quickly').localForecastText).not.toBeNull();
    expect(card('rising_quickly').localForecastText).toBe(number('1').localForecastText);
    expect(card('falling_quickly').localForecastText).toBe(number('-1').localForecastText);
    const steady = card('steady').localForecastText;
    expect(card('rising_quickly').localForecastText).not.toBe(steady);
    expect(card('falling_quickly').localForecastText).not.toBe(steady);
    expect(card('rising_quickly').localForecastText).not.toBe(card('falling_quickly').localForecastText);
  });

  it('rising and falling are 0.4 hPa/h: a rising or a falling barometer for Zambretti, where 0.2 was a steady one', () => {
    expect(card('rising').localForecastText).toBe(number('0.4').localForecastText);
    expect(card('falling').localForecastText).toBe(number('-0.4').localForecastText);
    expect(card('steady').localForecastText).toBe(number('0').localForecastText);
    // 0.4 is past the 0.3 at which Zambretti calls the pressure rising or falling; 0.2 was not
    expect(card('rising').localForecastText).not.toBe(card('steady').localForecastText);
    expect(card('falling').localForecastText).not.toBe(card('steady').localForecastText);
    expect(number('0.2').localForecastText).toBe(card('steady').localForecastText);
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
    ['rising_quickly', 1.0], ['rising', 0.4], ['steady', 0], ['falling', -0.4], ['falling_quickly', -1.0],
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

  it('in Sager\'s classes: a quick rise or fall is "slowly" (0.7 to 1.4 hPa/h), a plain one is steady (under 0.7)', () => {
    const quick = card('rising_quickly').pressureTrendHpaPerHour as number;
    const plain = card('rising').pressureTrendHpaPerHour as number;
    expect(quick).toBeGreaterThan(0.7);
    expect(quick).toBeLessThanOrEqual(1.4);
    expect(plain).toBeLessThan(0.7);
    expect(card('falling_quickly').pressureTrendHpaPerHour).toBe(-quick);
    expect(card('falling').pressureTrendHpaPerHour).toBe(-plain);
  });

  it('a word the card does not know is no trend for Sager, as a sensor that is unknown', () => {
    expect(card('sideways').pressureTrendHpaPerHour).toBeNull();
    expect(card('unknown').pressureTrendHpaPerHour).toBeNull();
  });

  it('a number is the number, for both', () => {
    expect(number('-1.6').pressureTrendHpaPerHour).toBeCloseTo(-1.6, 6);
  });
});

