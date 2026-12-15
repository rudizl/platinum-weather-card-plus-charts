import { describe, it, expect } from 'vitest';
import { readdirSync } from 'fs';
import { join, resolve } from 'path';
import '../src/platinum-weather-card';
import { makeHass, baseConfig, renderCard } from './helpers';

// The words an integration puts in a condition or icon-description sensor go through _weatherIcon. A word it did not
// list came back as 'unknown', and the pack drew its missing-icon triangle: the Bureau of Meteorology's 'storms' did (#95).

const ROOT = resolve(__dirname, '..');
const shipped = (pack: string) => new Set(readdirSync(join(ROOT, 'icons', pack)));

type Card = HTMLElement & {
  _weatherIcon(c: string): string;
  _getIconUrl(n: string, forForecast?: boolean, night?: boolean): string;
  _config: Record<string, unknown>;
};

async function card(elevation = 35, extra: Record<string, unknown> = {}): Promise<Card> {
  return (await renderCard(
    baseConfig({ section_order: ['overview'], entity_sun: 'sun.sun', ...extra } as never),
    makeHass({ 'sun.sun': { state: elevation > 0 ? 'above_horizon' : 'below_horizon', attributes: { elevation } } }),
  )) as Card;
}

// What the Bureau of Meteorology integration (bremor/bureau_of_meteorology, const.py MAP_CONDITION) can put in its
// icon descriptor sensor, and the conditions of Home Assistant's weather platform, which Met.no and OpenWeatherMap report.
// Two of them the card has never had a picture name for, and they are not this fix: 'cyclone' and 'exceptional'.
const BOM = [
  'clear', 'cloudy', 'dust', 'dusty', 'fog', 'frost', 'haze', 'hazy', 'heavy_shower', 'heavy_showers', 'light_rain',
  'light_shower', 'light_showers', 'mostly_sunny', 'partly-cloudy-day', 'partly-cloudy-night', 'partly_cloudy', 'rain',
  'shower', 'showers', 'snow', 'storm', 'storms', 'sunny', 'tropical_cyclone', 'wind', 'windy',
];
const HA = [
  'clear-night', 'cloudy', 'fog', 'hail', 'lightning', 'lightning-rainy', 'partlycloudy', 'pouring', 'rainy', 'snowy',
  'snowy-rainy', 'sunny', 'windy', 'windy-variant',
];

describe('the storm words (#95)', () => {
  it("'storms' is the storm icon, as 'storm' is", async () => {
    const c = await card();
    expect(c._weatherIcon('storms')).toBe('scattered-thunderstorms-day');
    expect(c._weatherIcon('storms')).toBe(c._weatherIcon('storm'));
  });

  it("'thunderstorms' is the lightning icon, as 'thunderstorm' is", async () => {
    const c = await card();
    expect(c._weatherIcon('thunderstorms')).toBe('isolated-thunderstorms-day');
    expect(c._weatherIcon('thunderstorms')).toBe(c._weatherIcon('thunderstorm'));
  });

  it("the old names give what they gave: 'storm' and 'stormy' the storm, 'thunderstorm' and 'lightning' the lightning", async () => {
    const c = await card();
    expect(c._weatherIcon('storm')).toBe('scattered-thunderstorms-day');
    expect(c._weatherIcon('stormy')).toBe('scattered-thunderstorms-day');
    expect(c._weatherIcon('thunderstorm')).toBe('isolated-thunderstorms-day');
    expect(c._weatherIcon('lightning')).toBe('isolated-thunderstorms-day');
    expect(c._weatherIcon('lightning-rainy')).toBe('isolated-thunderstorms-day');
  });

  it('and at night the night picture', async () => {
    const c = await card(-10);
    expect(c._weatherIcon('storms')).toBe('scattered-thunderstorms-night');
    expect(c._weatherIcon('thunderstorms')).toBe('isolated-thunderstorms-night');
  });
});

describe('every word an integration sends has an icon', () => {
  for (const word of [...new Set([...BOM, ...HA])]) {
    it(word, async () => {
      expect((await card())._weatherIcon(word), `${word} fell through to the missing-icon picture`).not.toBe('unknown');
    });
  }
});

describe('the storm pictures are in all three packs', () => {
  for (const elevation of [35, -10]) {
    for (const word of ['storm', 'storms', 'stormy', 'thunderstorm', 'thunderstorms']) {
      it(`${word}, ${elevation > 0 ? 'day' : 'night'}`, async () => {
        const c = await card(elevation);
        const name = c._weatherIcon(word);
        const file = (pack: string, extra: Record<string, unknown>) => {
          c._config = { ...c._config, ...extra };
          return c._getIconUrl(name).split('/').pop()!.split('?')[0];
        };
        expect(shipped('animated')).toContain(file('animated', { icon_pack: 'default', option_static_icons: false }));
        expect(shipped('static')).toContain(file('static', { icon_pack: 'default', option_static_icons: true }));
        const photo = file('photoreal', { icon_pack: 'photoreal' });
        expect(photo).not.toBe('p-unknown.webp');
        expect(shipped('photoreal')).toContain(photo);
      });
    }
  }
});
