import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import '../../src/platinum-weather-card';
import { EFFECTS_CSS } from '../../src/effects';
import { makeHass, baseConfig, renderCard, forgetSharedState } from '../helpers';

// #86: the clouds, the fog and the tint of the sky are the text colour mixed into the card's own
// background, with color-mix(). Many themes give --ha-card-background a gradient (a glass look),
// and color-mix() takes only a colour: every one of those colours became invalid and the clouds
// were not there at all. The card now works out the background it mixes into, as a colour it has
// checked, and sets it on the layer itself.

type Card = HTMLElement & { hass: unknown; updateComplete: Promise<unknown> };

const VARS = ['--ha-card-background', '--card-background-color'];
beforeEach(() => forgetSharedState());
afterEach(() => { for (const v of VARS) document.body.style.removeProperty(v); });

function theme(vars: Record<string, string>) {
  for (const v of VARS) document.body.style.removeProperty(v);
  for (const [k, v] of Object.entries(vars)) document.body.style.setProperty(k, v);
}
const hass = (themes: Record<string, unknown> = { darkMode: true }) =>
  makeHass({ 'sensor.condition': { state: 'cloudy' } }, { themes });
const config = () => baseConfig({ section_order: ['overview'], overview_layout: 'complete', entity_forecast_icon: 'sensor.condition', option_effects: 'full' } as never);
const fxBg = (el: HTMLElement) => (el.shadowRoot?.querySelector('.fx') as HTMLElement | null)?.style.getPropertyValue('--fx-bg').trim() ?? null;
async function settle(el: Card) { await el.updateComplete; await new Promise((r) => setTimeout(r, 0)); await el.updateComplete; }
async function mount(themes?: Record<string, unknown>) {
  const el = (await renderCard(config(), hass(themes))) as Card;
  await settle(el);
  return el;
}

describe('the effects mix into a colour, whatever the theme puts behind the card (#86)', () => {
  const GRADIENT = 'linear-gradient(155deg, rgba(80,59,45,0.97), rgba(32,40,42,0.88))';

  it('a gradient card background gives way to the theme\'s card colour', async () => {
    theme({ '--ha-card-background': GRADIENT, '--card-background-color': '#203040' });
    const el = await mount();
    expect(el.shadowRoot?.querySelector('.fx-cloud')).not.toBeNull();
    expect(fxBg(el)).toBe('#203040');
  });

  it('and to a dark grey when the theme has no card colour either', async () => {
    theme({ '--ha-card-background': GRADIENT });
    expect(fxBg(await mount())).toBe('#1c1c1c');
  });

  it('an image, or a value that is no colour at all, is passed over the same way', async () => {
    for (const bad of ['url(glass.png)', 'banana', 'linear-gradient(red, blue), #fff']) {
      theme({ '--ha-card-background': bad, '--card-background-color': 'rgb(10, 20, 30)' });
      expect(fxBg(await mount()), bad).toBe('rgb(10, 20, 30)');
    }
  });

  it('a card colour that is itself a gradient is passed over too', async () => {
    theme({ '--ha-card-background': GRADIENT, '--card-background-color': GRADIENT });
    expect(fxBg(await mount())).toBe('#1c1c1c');
  });

  it('a plain colour is used as it is', async () => {
    theme({ '--ha-card-background': 'rgba(12, 34, 56, 0.8)', '--card-background-color': '#ffffff' });
    expect(fxBg(await mount())).toBe('rgba(12, 34, 56, 0.8)');
  });

  it('transparent stays transparent, as it always was', async () => {
    theme({ '--ha-card-background': 'transparent', '--card-background-color': '#ffffff' });
    expect(fxBg(await mount())).toBe('transparent');
  });

  it('no theme at all: the card colour, then the dark grey, as the stylesheet had it', async () => {
    theme({});
    expect(fxBg(await mount())).toBe('#1c1c1c');
    theme({ '--card-background-color': '#fafafa' });
    expect(fxBg(await mount())).toBe('#fafafa');
  });

  it('a new theme, or dark mode switched, is read again', async () => {
    theme({ '--ha-card-background': GRADIENT, '--card-background-color': '#111111' });
    const el = await mount({ darkMode: true, theme: 'glass' });
    expect(fxBg(el)).toBe('#111111');
    theme({ '--ha-card-background': GRADIENT, '--card-background-color': '#eeeeee' });
    el.hass = hass({ darkMode: false, theme: 'glass' });
    await settle(el);
    expect(fxBg(el)).toBe('#eeeeee');
    theme({ '--ha-card-background': '#123456' });
    el.hass = hass({ darkMode: false, theme: 'plain' });
    await settle(el);
    expect(fxBg(el)).toBe('#123456');
  });

  it('every colour of the layer that leans on the background leans on --fx-bg, never on the theme\'s variable', () => {
    // the one line that names the theme's variable is the fallback for --fx-bg itself
    const named = EFFECTS_CSS.split('\n').filter((l) => /--ha-card-background|--card-background-color/.test(l));
    expect(named).toHaveLength(1);
    expect(named[0].trim()).toMatch(/^--fx-bg:/);
  });
});
