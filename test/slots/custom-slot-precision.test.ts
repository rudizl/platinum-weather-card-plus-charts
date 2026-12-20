import { describe, it, expect } from 'vitest';
import '../../src/platinum-weather-card';
import { makeHass, baseConfig, renderCard } from '../helpers';

// #136: the custom slots showed the raw state of the sensor, 2.2834645669 where Home Assistant shows 2.28, and a dot where the
// card's language writes a comma. A number now follows the entity's display precision and the card's decimal mark; a text state
// is shown as Home Assistant shows it; unknown, unavailable or missing is "---", as in the other slots. Like Home Assistant, the card
// writes a state as a number only for a numeric sensor (a display precision, a unit or a state class), so "2026" stays "2026".

type St = { state: string; attributes?: Record<string, unknown> };
const S = 'sensor.rain_inch';
const inch = { unit_of_measurement: 'in' };

async function slot(state: St | undefined, opts: { lang?: string; precision?: number; formatted?: Record<string, string> } = {}) {
  const states: Record<string, St> = state ? { [S]: state } : {};
  const overrides: Record<string, unknown> = {};
  if (opts.precision !== undefined) overrides.entities = { [S]: { entity_id: S, display_precision: opts.precision } };
  if (opts.formatted) overrides.formatEntityState = (s: St) => opts.formatted?.[s.state] ?? s.state;
  const el = (await renderCard(
    baseConfig({
      section_order: ['slots'],
      slot_l1: 'custom1',
      slot_r1: 'remove',
      custom1_value: S,
      custom1_label: 'Rain',
      custom1_units: 'in',
      ...(opts.lang ? { option_locale: opts.lang } : {}),
    } as never),
    makeHass(states as never, overrides as never),
  )) as HTMLElement;
  const value = el.shadowRoot?.querySelector('li[data-slot="custom1"] .custom-1-text') as HTMLElement;
  return { text: (value?.textContent ?? '').trim(), title: value?.getAttribute('title') ?? '' };
}

describe('the custom slots (#136)', () => {
  it('round a number to the display precision of the entity, in English', async () => {
    expect(await slot({ state: '2.2834645669' }, { lang: 'en', precision: 2 })).toEqual({ text: '2.28', title: '2.28' });
  });
  it('and with the decimal comma in German', async () => {
    expect(await slot({ state: '2.2834645669' }, { lang: 'de', precision: 2 })).toEqual({ text: '2,28', title: '2,28' });
  });
  it('round to a whole number when the precision is 0', async () => {
    expect((await slot({ state: '2.7' }, { lang: 'en', precision: 0 })).text).toBe('3');
  });
  it('pad to the precision, as Home Assistant does', async () => {
    expect((await slot({ state: '2' }, { lang: 'en', precision: 2 })).text).toBe('2.00');
  });
  it('keep every digit when no precision is set, with the decimal mark of the language', async () => {
    expect((await slot({ state: '2.2834645669', attributes: inch }, { lang: 'en' })).text).toBe('2.2834645669');
    expect((await slot({ state: '2.2834645669', attributes: inch }, { lang: 'de' })).text).toBe('2,2834645669');
    expect((await slot({ state: '42', attributes: inch }, { lang: 'de' })).text).toBe('42');
  });
  it('write a number only for a numeric sensor, as Home Assistant does: a year or a code stays as it is', async () => {
    expect((await slot({ state: '2026' }, { lang: 'en' })).text).toBe('2026');
    expect((await slot({ state: '09000' }, { lang: 'en' })).text).toBe('09000');
    expect((await slot({ state: '2.2834645669' }, { lang: 'de' })).text).toBe('2.2834645669');
  });
  it('never take a hexadecimal state for a number', async () => {
    expect((await slot({ state: '0x1A' }, { lang: 'en' })).text).toBe('0x1A');
    expect((await slot({ state: '0x1A', attributes: inch }, { lang: 'en' })).text).toBe('0x1A');
  });
  it('group the thousands of a numeric sensor, with a unit or a state class, as Home Assistant does', async () => {
    expect((await slot({ state: '12345', attributes: inch }, { lang: 'en' })).text).toBe('12,345');
    expect((await slot({ state: '12345', attributes: inch }, { lang: 'de' })).text).toBe('12.345');
    expect((await slot({ state: '12345', attributes: { state_class: 'measurement' } }, { lang: 'en' })).text).toBe('12,345');
  });
  it('show a text state as Home Assistant shows it', async () => {
    expect(await slot({ state: 'on' }, { formatted: { on: 'Ein' } })).toEqual({ text: 'Ein', title: 'Ein' });
  });
  it('show "---" for unknown, unavailable or a sensor that is not there', async () => {
    expect((await slot({ state: 'unknown' }, { precision: 2 })).text).toBe('---');
    expect((await slot({ state: 'unavailable' })).text).toBe('---');
    expect((await slot(undefined)).text).toBe('---');
  });
});
