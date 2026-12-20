import { describe, it, expect, vi, afterEach } from 'vitest';
import '../../src/platinum-weather-card';
import { TRANSLATIONS } from '../../src/translations';
import { makeHass, baseConfig, renderCard } from '../helpers';

// #104, seen in the screenshot of the languages: on a German, French or Bulgarian card the precipitation read "0.0" beside "7,3", the
// German rain rate slot said "Rate", and the sunrise and sunset said "4:35 PM" under a title of "12:10". The precipitation was the state
// of the sensor as it came; the times of the sun, with the time format `system`, took the language of the browser where the time of the
// update took the language of the card.

afterEach(() => vi.useRealTimers());

async function slots(locale: string, extra: Record<string, unknown> = {}, states: Record<string, unknown> = {}) {
  return (await renderCard(baseConfig({ section_order: ['slots'], option_locale: locale, ...extra } as never),
    makeHass(states as never))) as HTMLElement;
}
const text = (el: HTMLElement, sel: string) => el.shadowRoot!.querySelector(sel)?.textContent?.trim() ?? '';

describe('the precipitation in the decimal mark of the language', () => {
  const pos = { 'sensor.pos': { state: '0.0', attributes: { unit_of_measurement: 'mm' } }, 'sensor.pop': { state: '3' },
    'sensor.tom': { state: '1.25', attributes: { unit_of_measurement: 'mm' } } };
  const cfg = { slot_l1: 'possible_today', slot_r1: 'popforecast', slot_l2: 'possible_tomorrow',
    entity_pos: 'sensor.pos', entity_pop: 'sensor.pop', entity_possible_tomorrow: 'sensor.tom' };
  it('German, French and Bulgarian: a comma, with the decimals of the sensor', async () => {
    for (const l of ['de', 'fr', 'bg']) {
      const el = await slots(l, cfg, pos);
      expect(text(el, '.possible_today-text'), l).toBe('0,0');
      expect(text(el, '.pop-text-today'), l).toBe('0,0');
      expect(text(el, '.possible_tomorrow-text'), l).toBe('1,25');
    }
  });
  it('English: a point, as before', async () => {
    const el = await slots('en', cfg, pos);
    expect(text(el, '.possible_today-text')).toBe('0.0');
    expect(text(el, '.possible_tomorrow-text')).toBe('1.25');
  });
  it('what is no number stays as it is', async () => {
    const el = await slots('de', cfg, { ...pos, 'sensor.pos': { state: 'unknown' } });
    expect(text(el, '.possible_today-text')).toBe('---');
  });
});

describe('the times of the sun with the time format `system` follow the language of the card', () => {
  const at = (h: number, m: number) => new Date(2026, 11, 17, h, m);
  async function sun(locale: string) {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(at(12, 10));
    const el = await slots(locale, { slot_l1: 'sun_next', slot_r1: 'sun_following', entity_sun: 'sun.sun', option_time_format: 'system' },
      { 'sun.sun': { state: 'above_horizon', attributes: { elevation: 20, next_setting: at(16, 35).toISOString(),
        next_rising: new Date(2026, 11, 18, 7, 32).toISOString() } } });
    return text(el, '.sun-next-text');
  }
  it('German, French, Bulgarian: 24 hours, as their time of the update', async () => {
    for (const l of ['de', 'fr', 'bg']) {
      const t = await sun(l);
      expect(t, l).toMatch(/16:35/);
      expect(t, l).not.toMatch(/[AP]M/i);
    }
  });
  it('English: the 12-hour time of the language', async () => {
    expect(await sun('en')).toMatch(/4:35\s?PM/i);
  });
});

describe('the words of the card are translated', () => {
  // the words that are the same in a language as in English, on purpose: Min and Max (and Min:, Max: of the days down) are written so in most of them, Obs is short for the
  // observed of each, and the Czech say UV index
  const SAME = new Set(['UV', 'PM2.5', 'PM10', 'Sager', 'Zambretti', 'Min', 'Max', 'Min:', 'Max:', 'Obs Min', 'Obs Max', 'UV index']);
  it('no word of the card is left in English in another language (the German rain rate said "Rate")', () => {
    const en = TRANSLATIONS.en.card;
    const left: string[] = [];
    for (const [l, t] of Object.entries(TRANSLATIONS)) {
      if (l === 'en') continue;
      for (const k of Object.keys(en)) {
        if (t.card[k] === en[k] && /[a-z]{3,}/i.test(en[k]) && !SAME.has(en[k])) left.push(`${l}.${k}=${en[k]}`);
      }
    }
    expect(left).toEqual([]);
  });
  it('the German rain rate, short', () => {
    expect(TRANSLATIONS.de.card.rain_rate_compact).toBe('Regen');
  });
});
