import { describe, it, expect } from 'vitest';
import '../../src/platinum-weather-card';
import { makeHass, makeForecast, baseConfig, renderCard } from '../helpers';

// #140: with a weather entity the tooltip of the chart showed the condition as the forecast has it, "partlycloudy", while the
// tooltip of the days above it translated it first ("Partly cloudy"). Both translate it now, the same way.

const W = 'weather.test';
const WORDS: Record<string, Record<string, string>> = {
  en: { partlycloudy: 'Partly cloudy', rainy: 'Rainy', sunny: 'Sunny' },
  cs: { partlycloudy: 'Polojasno', rainy: 'Déšť', sunny: 'Slunečno' },
  de: { partlycloudy: 'Teilweise bewölkt', rainy: 'Regnerisch', sunny: 'Sonnig' },
};
const conditions = ['partlycloudy', 'rainy', 'sunny'];

async function draw(lang: string) {
  const localize = (key: string) => {
    const m = key.match(/^component\.weather\.entity_component\._\.state\.(.+)$/);
    return m ? (WORDS[lang][m[1]] ?? '') : '';
  };
  const forecast = makeForecast(4).map((f, i) => ({ ...f, condition: conditions[i % 3] }));
  return (await renderCard(
    baseConfig({
      section_order: ['daily_forecast'],
      weather_entity: W,
      entity_summary_1: W,
      option_locale: lang,
      daily_forecast_days: 3,
      option_show_current_day: true,
      option_tooltips: true,
      option_show_temperature_chart: true,
    } as never),
    makeHass({ [W]: { state: 'sunny', attributes: { temperature: 21 } } }, { forecast, localize, language: lang } as never),
  )) as HTMLElement;
}

// the date of each tooltip and the line under it, the condition
function rows(blocks: Element[]) {
  return blocks.map((b) => [...b.querySelectorAll('.fcasttooltiptext')].slice(0, 2).map((r) => (r.textContent ?? '').trim()));
}

describe('the condition in the tooltip of the chart (#140)', () => {
  for (const lang of ['en', 'cs', 'de']) {
    it(`is the same text as in the tooltip of the days, translated, in ${lang}`, async () => {
      const el = await draw(lang);
      const root = el.shadowRoot as ShadowRoot;
      const strip = rows([...root.querySelectorAll('[id^="fcast-summary-"]')]);
      const chart = rows([...root.querySelectorAll('.day-horiz.fcasttooltip > .fcasttooltipblock')].filter((b) => !b.id));
      expect(strip.length).toBe(3);
      expect(chart).toEqual(strip);
      expect(chart.map((r) => r[1])).toEqual(conditions.map((c) => WORDS[lang][c]));
    });
  }
});
