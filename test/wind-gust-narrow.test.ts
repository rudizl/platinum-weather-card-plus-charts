import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { join } from 'path';
import '../src/platinum-weather-card';
import { makeHass, baseConfig, renderCard, forgetSharedState } from './helpers';

// #107: in a narrow card the wind slot was cut off at the edge of its column, "SSW 2km/h (Gu", and the card offered under Add to
// dashboard, By entity, is narrow. The slot was one flex row that never wrapped. Its texts are in a box that wraps now, after the icon,
// and the gust is one piece in it, so it goes whole to a second line. jsdom does not lay out: the test reads the rules and the markup.

const card = readFileSync(join(__dirname, '..', 'src', 'platinum-weather-card.ts'), 'utf8');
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
  it('the texts wrap after the icon, and the gust does not break', () => {
    expect(rule('.slot-list .slot-wrap')).toMatch(/flex-wrap:\s*wrap/);
    expect(rule('.slot-list .slot-wrap')).toMatch(/min-width:\s*0/);
    expect(rule('.slot-list .slot-gust')).toMatch(/white-space:\s*nowrap/);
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
    expect(gust.textContent!.replace(/\s+/g, ' ').trim()).toBe('(Gust 7km/h)');
    expect(box.textContent!.replace(/\s+/g, '')).toMatch(/^SSW2km\/h\(Gust7km\/h\)$/);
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
