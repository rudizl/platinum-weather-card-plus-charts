// The rain behind the card and the rain gauge. The review of 2.7, finding 3: a dry gauge gave heavier rain behind the card than a gauge
// that measured light rain.
import { describe, it, expect } from 'vitest';
import '../../src/platinum-weather-card';
import { Any, clean, plan, makeHass, baseConfig, renderCard, forgetSharedState } from '../helpers';
clean();

const mount = async (rate: string) => (await renderCard(baseConfig({ option_effects: 'full', entity_forecast_icon: 'sensor.c', entity_rain_rate: 'sensor.r' } as never),
  makeHass({ 'sensor.c': { state: 'rainy' }, 'sensor.r': { state: rate, attributes: { unit_of_measurement: 'mm/h' } } }))) as Any;

describe('the rain behind the card and the gauge (option_cloud_overrides_icon off, the default)', () => {
  it('a gauge that reads nothing does not draw a heavier rain than a gauge that reads a drizzle', async () => {
    const drizzle = plan(await mount('0.6')).rain.intensity; // 0.2
    forgetSharedState(); // no rain in the last fifteen minutes, which the card would hold on to
    const dry = plan(await mount('0.0')).rain?.intensity ?? 0; // 0.9: the name of the icon, as if there were no gauge
    expect(dry).toBeLessThanOrEqual(drizzle);
  });
});

// The review of 2.7, finding 4: a gauge in in/h was read as mm/h. The part of the icon is in test/slots/rain-rate-units.test.ts.
describe('a gauge in inches an hour', () => {
  const inUnit = async (rate: string, unit: string) => (await renderCard(baseConfig({ option_effects: 'full', entity_forecast_icon: 'sensor.c', entity_rain_rate: 'sensor.r', entity_sun: 'sun.sun' } as never),
    makeHass({ 'sensor.c': { state: 'rainy' }, 'sun.sun': { state: 'above_horizon' }, 'sensor.r': { state: rate, attributes: { unit_of_measurement: unit } } }))) as Any;
  it('0.5 in/h is 12.7 mm/h: the rain behind the card is as heavy as for 12.7 mm/h', async () => {
    const metric = plan(await inUnit('12.7', 'mm/h')).rain.intensity;
    forgetSharedState();
    expect(plan(await inUnit('0.5', 'in/h')).rain.intensity).toBe(metric);
  });
});

// The review of 2.7 (M18): a mutation no test caught.
describe('a gauge does not judge sleet', () => {
  async function sleet(rate: string) {
    return (await renderCard(baseConfig({ option_effects: 'full', entity_forecast_icon: 'sensor.c', entity_sun: 'sun.sun', entity_rain_rate: 'sensor.r' } as never),
      makeHass({ 'sensor.c': { state: 'snowy-rainy' }, 'sun.sun': { state: 'above_horizon', attributes: { elevation: 30 } },
        'sensor.r': { state: rate, attributes: { unit_of_measurement: 'mm/h' } } }))) as Any;
  }
  it('sleet is the same rain whatever the gauge reads, and a dry gauge does not take it away', async () => {
    const heavy = plan(await sleet('12')).rain;
    expect(heavy).not.toBeNull();
    expect(plan(await sleet('0.5')).rain).toEqual(heavy);
    expect(plan(await sleet('0')).rain).toEqual(heavy);
  });
});
