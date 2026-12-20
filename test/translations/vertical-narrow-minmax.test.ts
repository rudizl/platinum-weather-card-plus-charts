import { describe, it, expect } from 'vitest';
import '../../src/platinum-weather-card';
import { TRANSLATIONS } from '../../src/translations';
import { makeHass, makeForecast, baseConfig, renderCard } from '../helpers';

// #106, the days down once more. "Min:" and "Max:" were written in English whatever the card's language; they are card
// translations now. And in a narrow card a long label pushed the figure and its unit out of the line: the line is a flex
// row now, where only the label gives way and ends in an ellipsis.

type St = { state: string; attributes?: Record<string, unknown> };
const W = 'weather.home';
const languages = Object.keys(TRANSLATIONS);
const vertical = { section_order: ['daily_forecast'], daily_forecast_layout: 'vertical', daily_forecast_days: 3, show_section_daily_forecast: true };
const states = (): Record<string, St> => ({
  [W]: { state: 'cloudy', attributes: { temperature: 12, supported_features: 3, precipitation_unit: 'mm' } },
});
async function draw(config: Record<string, unknown>) {
  return (await renderCard(baseConfig(config as never), makeHass(states(), { forecast: makeForecast(6, 0) } as never))) as HTMLElement;
}
const texts = (el: HTMLElement, selector: string) =>
  [...(el.shadowRoot?.querySelectorAll(selector) ?? [])].map((e) => (e.textContent ?? '').trim());

// the body of the rule whose selector is exactly this one, in the styles of a card that is drawn
async function rule(selector: string) {
  const el = (await draw({ ...vertical, weather_entity: W })) as unknown as { styles: { cssText: string } };
  const css = String(el.styles.cssText).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ');
  const at = css.split('}').map((r) => r.trim()).find((r) => r.split('{')[0].trim() === selector);
  return at ? at.split('{')[1].trim() : '';
}

describe('Min: and Max: of the days down (#106)', () => {
  it('are in every language', () => {
    for (const lang of languages) {
      expect(TRANSLATIONS[lang].card.forecast_min_label, lang).toBeTruthy();
      expect(TRANSLATIONS[lang].card.forecast_max_label, lang).toBeTruthy();
    }
    expect(TRANSLATIONS.bg.card.forecast_min_label).toBe('Мин:');
    expect(TRANSLATIONS.bg.card.forecast_max_label).toBe('Макс:');
  });
  for (const lang of languages) {
    it(`are drawn in ${lang}`, async () => {
      const { forecast_min_label: min, forecast_max_label: max } = TRANSLATIONS[lang].card;
      const el = await draw({ ...vertical, weather_entity: W, option_locale: lang });
      expect(texts(el, '.daily-forecast-vert-section .temp-label')).toEqual([min, max, min, max, min, max]);
    });
  }
});

describe('a narrow card, days down (#106)', () => {
  it('lays each line out as one flex row', async () => {
    expect(await rule('.f-slot-vert')).toMatch(/display: flex;/);
    expect(await rule('.f-slot-vert')).not.toMatch(/(^|[^-])height: 24px/);
  });
  it('lets the label give way and end in an ellipsis', async () => {
    const label = await rule('.f-slot-vert > .f-label');
    expect(label).toMatch(/text-overflow: ellipsis;/);
    expect(label).toMatch(/overflow: hidden;/);
    expect(label).toMatch(/min-width: 0;/);
    expect(label).toMatch(/flex-shrink: 1;/);
  });
  it('keeps the figure and its unit whole', async () => {
    expect(await rule('.f-slot-vert > *')).toMatch(/flex-shrink: 0;/);
  });
  it('narrows the rain column, never the temperatures', async () => {
    expect(await rule('.day-vert-rain')).toMatch(/min-width: 0;/);
    expect(await rule('.day-vert-temps')).not.toMatch(/min-width/);
  });
  it('gives a longer Min or Max word the room it needs, and the 32 px it always had', async () => {
    const label = await rule('.temp-label');
    expect(label).toMatch(/min-width: 32px;/);
    expect(label).not.toMatch(/(^|[^-])width: 32px/);
  });
});
