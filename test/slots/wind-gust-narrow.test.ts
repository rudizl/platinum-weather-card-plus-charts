import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { join } from 'path';
import '../../src/platinum-weather-card';
import { makeHass, baseConfig, renderCard, forgetSharedState } from '../helpers';

// #107: in a narrow card the wind slot was cut off at the edge of its column, "SSW 2km/h (Gu", and the card offered under Add to
// dashboard, By entity, is narrow. The slot was one flex row that never wrapped. Its texts are in a box that wraps now, after the icon,
// and the gust goes whole to a second line. In a card of 6 columns (245 px) even a line of its own was too narrow for "(Пориви 7km/h)", so it
// was cut off on the second line, and a space after the speed went to a line of its own, which left the icon alone between two lines of
// text. The gust breaks once now, after its label, the figure and its unit staying together, and the spaces are a column gap, which is
// only there between two pieces on one line. jsdom does not lay out: the test reads the rules and the markup.

const card = readFileSync(join(__dirname, '..', '..', 'src', 'platinum-weather-card.ts'), 'utf8');
const rule = (sel: string): string => {
  const m = card.match(new RegExp(`\\n\\s*${sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*\\{([\\s\\S]*?)\\n\\s*\\}\\n`));
  return m ? m[1] : '';
};

async function wind(slot: string, extra: Record<string, unknown>, states: Record<string, unknown>) {
  return (await renderCard(baseConfig({ section_order: ['slots'], slot_l1: slot, option_locale: 'en', ...extra } as never),
    makeHass(states as never))) as HTMLElement;
}

describe('the wind slot in a narrow card (#107)', () => {
  beforeEach(() => forgetSharedState());
  it('the texts wrap after the icon; the gust breaks only after its label, and never past its line', () => {
    expect(rule('.slot-list .slot-wrap')).toMatch(/flex-wrap:\s*wrap/);
    expect(rule('.slot-list .slot-wrap')).toMatch(/min-width:\s*0/);
    expect(rule('.slot-list .slot-wrap')).toMatch(/column-gap:/);
    expect(rule('.slot-list .slot-gust')).toMatch(/flex-wrap:\s*wrap/);
    expect(rule('.slot-list .slot-gust')).toMatch(/max-width:\s*100%/);
    expect(rule('.slot-list .slot-piece')).toMatch(/white-space:\s*nowrap/);
  });
  it('the icon stays by the first line of a wind slot that wraps', () => {
    expect(rule('.slot-list li[data-slot="wind"] .slot, .slot-list li[data-slot="wind_kt"] .slot')).toMatch(/align-items:\s*flex-start/);
  });
  it('a wind slot that wraps grows, instead of running into the next slot (the rows are 24 px high)', () => {
    const r = rule('.slot-list li[data-slot="wind"], .slot-list li[data-slot="wind_kt"]');
    expect(r).toMatch(/height:\s*auto/);
    expect(r).toMatch(/min-height:\s*24px/);
  });
  it('wind: the bearing, the speed and the whole gust in the box, the icon outside it', async () => {
    const el = await wind('wind', { entity_wind_speed: 'sensor.ws', entity_wind_gust: 'sensor.wg', entity_wind_bearing: 'sensor.wd' }, {
      'sensor.ws': { state: '2', attributes: { unit_of_measurement: 'km/h' } }, 'sensor.wg': { state: '7', attributes: { unit_of_measurement: 'km/h' } },
      'sensor.wd': { state: '200' } });
    const li = el.shadowRoot!.querySelector('li[data-slot="wind"]')!;
    const box = li.querySelector('.slot > .slot-wrap')!;
    expect(box).toBeTruthy();
    expect(li.querySelector('.slot > .slot-icon')).toBeTruthy();
    expect(box.querySelector('.slot-icon')).toBeNull();
    const gust = box.querySelector('.slot-gust')!;
    expect(gust.textContent!.replace(/\s+/g, '')).toBe('(Gust7km/h)');
    expect(gust.querySelector('.slot-piece')!.textContent!.replace(/\s+/g, '')).toBe('7km/h)');
    expect([...box.children].find((c) => c.classList.contains('slot-piece'))!.textContent!.replace(/\s+/g, '')).toBe('2km/h');
    expect(box.textContent!.replace(/\s+/g, '')).toMatch(/^SSW2km\/h\(Gust7km\/h\)$/);
    // no space as a piece of its own between the pieces of the box: that went to a line of its own
    expect([...box.childNodes].some((n) => n.nodeType === 3 && /\u00a0/.test(n.textContent ?? ''))).toBe(false);
  });
  it('wind in knots: the same', async () => {
    const el = await wind('wind_kt', { entity_wind_speed_kt: 'sensor.ws', entity_wind_gust_kt: 'sensor.wg' }, {
      'sensor.ws': { state: '4' }, 'sensor.wg': { state: '9' } });
    const box = el.shadowRoot!.querySelector('li[data-slot="wind_kt"] .slot > .slot-wrap')!;
    expect(box.querySelector('.slot-gust')!.textContent!.replace(/\s+/g, '')).toBe('(Gust9Kt)');
  });
  it('without a gust, no empty piece', async () => {
    const el = await wind('wind', { entity_wind_speed: 'sensor.ws' }, { 'sensor.ws': { state: '2', attributes: { unit_of_measurement: 'km/h' } } });
    expect(el.shadowRoot!.querySelector('li[data-slot="wind"] .slot-gust')).toBeNull();
  });
});
