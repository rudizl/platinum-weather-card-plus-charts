import { describe, it, expect } from 'vitest';
import '../../src/platinum-weather-card';
import { makeHass, baseConfig, renderCard } from '../helpers';

// Found while the README pictures were taken, on a real Home Assistant (November 2026).

describe('a time format the card does not know is the one of Home Assistant', () => {
  // `option_time_format` takes `system`, `12hour` or `24hour`. A value such as `24` was passed on as it was, and the times of the sun were
  // drawn as `undefined` (and the update time as `---`): an unknown value now means what `system` means.
  async function fmt(option: string | undefined, ha: string) {
    const hass = makeHass({ 'weather.w': { state: 'sunny', attributes: { temperature: 12 } } });
    (hass as unknown as { locale: Record<string, unknown> }).locale = { ...(hass as unknown as { locale: Record<string, unknown> }).locale, time_format: ha };
    const el = (await renderCard(baseConfig({ weather_entity: 'weather.w', ...(option !== undefined ? { option_time_format: option } : {}) } as never), hass)) as unknown as { timeFormat: string };
    return el.timeFormat;
  }
  it.each([
    ['24', '12', '12hour'], ['12', '24', '24hour'], ['bogus', '24', '24hour'], ['', '12', '12hour'],
  ])('`%s` with Home Assistant at %s is %s', async (option, ha, expected) => {
    expect(await fmt(option, ha)).toBe(expected);
  });
  it('the three that it knows are kept', async () => {
    expect(await fmt('12hour', '24')).toBe('12hour');
    expect(await fmt('24hour', '12')).toBe('24hour');
    expect(await fmt('system', '24')).toBe('24hour');
  });
});
