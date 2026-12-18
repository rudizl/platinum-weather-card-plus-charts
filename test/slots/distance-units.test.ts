// Units of distance, for the lightning distance and the visibility. The review of 2.7, finding 10: units that kmPer did not know were
// read as kilometres.
import { describe, it, expect } from 'vitest';
import '../../src/platinum-weather-card';
import { kmPer } from '../../src/distance';
import { Any, clean, makeHass, baseConfig, renderCard } from '../helpers';

describe('units of distance', () => {
  it('a mile spelled out is a mile', () => {
    expect(kmPer('miles')).toBeCloseTo(1.609344, 6);
    expect(kmPer('mile')).toBeCloseTo(1.609344, 6);
  });
  it('millimetres and inches, which Home Assistant has as units of distance, are not kilometres', () => {
    expect(kmPer('mm')).toBeCloseTo(0.000001, 9);
    expect(kmPer('in')).toBeCloseTo(0.0000254, 9);
  });
});

// The review of 2.7 (M05, M06, M24): units that were right, but whose breaking no test caught.
describe('more units of distance', () => {
  it('a nautical mile and a foot', () => {
    expect(kmPer('nmi')).toBeCloseTo(1.852, 6);
    expect(kmPer('ft')).toBeCloseTo(0.0003048, 9);
  });
});

describe('visibility in feet', () => {
  clean();
  it('is read as feet, not as kilometres', async () => {
    const el = (await renderCard(baseConfig({ entity_visibility: 'sensor.vis' } as never),
      makeHass({ 'sensor.vis': { state: '3280.84', attributes: { unit_of_measurement: 'ft' } } }))) as Any;
    expect(el._visibilityKm).toBeCloseTo(1, 2);
  });
});
