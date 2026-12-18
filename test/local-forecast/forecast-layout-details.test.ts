import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { join } from 'path';
import '../../src/platinum-weather-card';
import { makeHass, baseConfig, renderCard, forgetSharedState } from '../helpers';

// #102: in the forecast layout of the overview the local forecast and what follows it ran together ("Fair.Cloud is broken."). The box
// is a flex container, and in a row the text and the details sat side by side. In a column the details go under the forecast, as in
// the complete layout. jsdom does not lay out, so the test reads the rule and checks that the details are their own element.

const card = readFileSync(join(__dirname, '..', '..', 'src', 'platinum-weather-card.ts'), 'utf8');
const rule = (sel: string): string => {
  // up to the closing brace on a line of its own: the values hold ${...}
  const m = card.match(new RegExp(`\\n\\s*\\${sel}\\s*\\{([\\s\\S]*?)\\n\\s*\\}\\n`));
  return m ? m[1] : '';
};

async function zambretti(layout: string) {
  return (await renderCard(baseConfig({ section_order: ['overview'], overview_layout: layout, option_local_forecast: true,
    option_local_forecast_verbose: true, entity_pressure: 'sensor.press', entity_pressure_trend: 'sensor.trend' } as never), makeHass({
      'sensor.press': { state: '1020', attributes: { unit_of_measurement: 'hPa' } }, 'sensor.trend': { state: '2.0', attributes: { unit_of_measurement: 'hPa/h' } },
    }))) as HTMLElement;
}

describe('the forecast layout: the details under the forecast (#102)', () => {
  beforeEach(() => forgetSharedState());
  it('the box of the forecast layout is a column, so its children stack', () => {
    const r = rule('.forecast-text-right');
    expect(r).toMatch(/display:\s*flex/);
    expect(r).toMatch(/flex-direction:\s*column/);
  });
  it('the details are an element of their own inside the box, after the forecast', async () => {
    const el = await zambretti('forecast');
    const box = el.shadowRoot!.querySelector('.forecast-text-right') as HTMLElement;
    expect(box).toBeTruthy();
    const details = box.querySelector('.forecast-details');
    expect(details?.textContent?.toLowerCase()).toContain('pressure');
    const main = [...box.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim();
    expect(main).toBeTruthy();
    expect(main.toLowerCase()).not.toContain('pressure');
  });
  it('the complete layout keeps its block box', () => {
    expect(rule('.forecast-text')).not.toMatch(/display:\s*flex/);
  });
});
