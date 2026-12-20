import { describe, it, expect } from 'vitest';
import '../../src/platinum-weather-card';
import { makeHass, baseConfig, renderCard } from '../helpers';

// #136: the custom slots showed the raw state of the sensor, 2.2834645669 where Home Assistant shows 2.28, and a dot where the
// card's language writes a comma. A number now follows the entity's display precision and the card's decimal mark; a text state
// is shown as Home Assistant shows it; unknown, unavailable or missing is "---", as in the other slots.

type St = { state: string; attributes?: Record<string, unknown> };
const S = 'sensor.rain_inch';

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
    expect((await slot({ state: '2.2834645669' }, { lang: 'en' })).text).toBe('2.2834645669');
    expect((await slot({ state: '2.2834645669' }, { lang: 'de' })).text).toBe('2,2834645669');
    expect((await slot({ state: '42' }, { lang: 'de' })).text).toBe('42');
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
