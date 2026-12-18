import { describe, it, expect, afterEach } from 'vitest';
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';
import '../../src/editor';
import { makeHass } from '../helpers';

// The first screen of the editor looks like the Settings of Home Assistant (2.7): the sections and the topics each in one frame like a
// card, a thin line between the rows, the icons of the topics round. It is our own CSS with the theme's variables: no element of
// Home Assistant's that is not public (ha-navigation-list and the like), which could change under the card with any release.
// The type keeps the sizes of beta.16 (Руди, 10.12): a title of 14 px over a hint of 12 px, rows of 56 px.

type Editor = HTMLElement & { setConfig: (c: unknown) => void; hass: unknown; updateComplete: Promise<unknown> };
async function editor(config: Record<string, unknown> = {}) {
  const el = document.createElement('platinum-weather-card-plus-charts-editor') as Editor;
  el.setConfig({ card_config_version: 8, weather_entity: 'weather.home', ...config });
  el.hass = makeHass({ 'weather.home': { state: 'cloudy' } });
  document.body.appendChild(el); await el.updateComplete;
  return el;
}
afterEach(() => { document.body.innerHTML = ''; });

const Editor = () => customElements.get('platinum-weather-card-plus-charts-editor') as unknown as { styles: { cssText: string } | { cssText: string }[] };
const css = () => [Editor().styles].flat().map((s) => s.cssText).join('\n').replace(/\/\*[\s\S]*?\*\//g, '');
// every rule whose selector list names the selector, joined: a later rule may add to or override an earlier one
const rules = (sel: string) => [...css().matchAll(/([^{}]+)\{([^}]*)\}/g)]
  .filter((m) => m[1].split(',').map((x) => x.trim()).includes(sel)).map((m) => m[2]).join(';');

describe('the first screen, as the Settings of Home Assistant', () => {
  it('the sections in one frame, all of them and nothing else', async () => {
    const el = await editor();
    const groups = [...el.shadowRoot!.querySelectorAll('.settings-group')];
    expect(groups).toHaveLength(2);
    const [sections, topics] = groups;
    const rows = [...el.shadowRoot!.querySelectorAll('.section-row')];
    expect(rows.length).toBeGreaterThanOrEqual(7);
    for (const r of rows) expect(r.parentElement, [...r.classList].join(' ')).toBe(sections);
    expect([...sections.children].every((c) => c.classList.contains('section-row'))).toBe(true);
    // the heading stays above the frame, not in it
    expect(sections.previousElementSibling?.classList.contains('topics-heading')).toBe(true);
    const topicRows = [...el.shadowRoot!.querySelectorAll('.topic-row')];
    expect(topicRows).toHaveLength(5);
    for (const r of topicRows) expect(r.parentElement).toBe(topics);
    expect(topics.previousElementSibling?.classList.contains('topics-heading')).toBe(true);
  });

  it('the frame is drawn like a card, from the variables of the theme', () => {
    const g = rules('.settings-group');
    expect(g).toMatch(/background:\s*var\(--ha-card-background,\s*var\(--card-background-color/);
    expect(g).toMatch(/border-radius:\s*var\(--ha-card-border-radius,\s*12px\)/);
    expect(g).toMatch(/border:[^;]*var\(--ha-card-border-color,\s*var\(--divider-color/);
    expect(g).toMatch(/overflow:\s*hidden/);
  });

  it('a thin line between the rows, and none under the last', () => {
    expect(rules('.settings-group > * + *')).toMatch(/border-top:\s*1px solid var\(--divider-color/);
    expect(rules('.settings-group > .topic-row')).toMatch(/border-bottom:\s*0/);
  });

  it('the icons of the topics are round, 36 px, with an icon of 20 px (40 was heavy in a row of 56)', () => {
    const t = rules('.topic-tile');
    expect(t).toMatch(/border-radius:\s*50%/);
    expect(t).toMatch(/width:\s*36px/);
    expect(t).toMatch(/height:\s*36px/);
    expect(t).toMatch(/--mdc-icon-size:\s*20px/);
  });

  it('the type of beta.16: a title of 14 px over a hint of 12 px, for the sections and the topics alike', () => {
    expect(rules('.settings-group .section-title')).toMatch(/font-size:\s*14px/);
    expect(rules('.settings-group .row-summary')).toMatch(/font-size:\s*12px/);
  });

  it('rows of 56 px: the 48 of beta.16, with a little air for the frame and the lines', () => {
    const row = rules('.settings-group > .section-row');
    expect(row).toMatch(/min-height:\s*56px/);
    expect(row).toMatch(/padding-block:\s*4px/);
    expect(row).toMatch(/padding-inline:\s*16px 8px/);
    expect(rules('.settings-group > .topic-row')).toMatch(/min-height:\s*56px/);
  });

  it('the headings over the frames: 14 px, level with the text of the rows (16 px in)', () => {
    const h = rules('.topics-heading');
    expect(h).toMatch(/font-size:\s*14px/);
    expect(h).toMatch(/padding-inline-start:\s*16px/);
    // no margin at the sides on top of it, or the heading would sit further in than the rows
    expect(h).toMatch(/margin:\s*24px 0 8px/);
  });

  it('on a phone the icon of each section stays, as in beta.16', () => {
    // it was hidden while the titles were 16 px; at 14 px they fit beside it at 390 px
    expect(css()).not.toMatch(/\.section-icon\s*\{[^}]*display:\s*none/);
  });

  it('one rule for the frame, not two', () => {
    const own = [...css().matchAll(/([^{}]+)\{/g)].map((m) => m[1].trim()).filter((sel) => sel === '.settings-group');
    expect(own).toHaveLength(1);
  });

  it('right to left too: the rules of the first screen name the start and the end, not left and right', () => {
    // the card speaks Hebrew; a row that starts on the left there is drawn backwards
    // the rules inside @container too: the wrapper of an at-rule is taken off, so that they read as any other
    const flat = css().replace(/@container[^{]*\{/g, '');
    const own = [...flat.matchAll(/([^{}]+)\{([^}]*)\}/g)]
      .filter((m) => /\.settings-group|\.interactions|\.topics-heading/.test(m[1]));
    expect(own.length).toBeGreaterThan(5);
    for (const m of own) {
      expect(m[2], m[1].trim()).not.toMatch(/(margin|padding|border)-(left|right)\s*:|\b(left|right)\s*:|text-align:\s*(left|right)/);
      // a shorthand of four sides is left and right in disguise
      expect(m[2], m[1].trim()).not.toMatch(/(?:^|;|\s)(margin|padding):[ \t]*[^;\s]+[ \t]+[^;\s]+[ \t]+[^;\s]+[ \t]+[^;\s]+[ \t]*(?:;|$)/m);
    }
  });

  it('Interactions, under the two frames, has their corners and their room above it', () => {
    const i = rules('.interactions');
    expect(i).toMatch(/border-radius:\s*var\(--ha-card-border-radius,\s*12px\)/);
    // as much as the heading above each frame has
    expect(i).toMatch(/margin-top:\s*24px/);
    expect(rules('.topics-heading')).toMatch(/margin:\s*24px/);
  });

  it('no list element of Home Assistant in the card', () => {
    const dir = join(__dirname, '..', '..', 'src');
    for (const f of readdirSync(dir).filter((x) => x.endsWith('.ts'))) {
      const src = readFileSync(join(dir, f), 'utf8');
      expect(src, f).not.toMatch(/<ha-(navigation-list|md-list|md-list-item|list-item|settings-row|config-navigation)\b/);
    }
  });
});
