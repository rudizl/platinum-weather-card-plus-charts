import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { join } from 'path';
import '../../src/editor';
import { makeHass } from '../helpers';

// #99: clearing the lightning distance in the editor saved nothing. The handlers skipped a change when the new value equalled the field's
// getter, and a field without a getter gave undefined, the same as the undefined a cleared ha-entity-picker reports, so the clear looked
// like no change. Whether something changed is a question about the configuration itself.

interface EditorEl extends HTMLElement {
  setConfig: (c: Record<string, unknown>) => void;
  hass: unknown;
  updateComplete: Promise<unknown>;
  _valueChanged: (ev: unknown) => void;
  _valueChangedNumber: (ev: unknown) => void;
  _valueChangedPicker: (ev: unknown) => void;
}

async function editor(config: Record<string, unknown> = {}) {
  const el = document.createElement('platinum-weather-card-plus-charts-editor') as EditorEl;
  el.setConfig({ type: 'custom:platinum-weather-card-plus-charts', ...config } as never);
  el.hass = makeHass();
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}

function captureSaved(el: EditorEl): () => Record<string, unknown> | undefined {
  let saved: Record<string, unknown> | undefined;
  el.addEventListener('config-changed', ((e: CustomEvent) => {
    saved = e.detail.config;
  }) as EventListener);
  return () => saved;
}

const picker = (configValue: string, value: unknown) => ({ target: { configValue }, detail: { value } });

function deepFreeze<T>(o: T): T {
  if (o && typeof o === 'object' && !Object.isFrozen(o)) {
    Object.freeze(o);
    for (const v of Object.values(o as Record<string, unknown>)) deepFreeze(v);
  }
  return o;
}

// the pickers that had no getter when #99 came in
const noGetter = [
  'entity_cloud_cover', 'entity_dew_point', 'entity_hourly', 'entity_lightning_azimuth', 'entity_lightning_distance', 'entity_rain_rate',
  'entity_solar_radiation', 'entity_uv_index', 'entity_warning', 'entity_pm25', 'entity_pm10',
];

// every entity picker in the editor, read from its source, so a picker added later is covered too
const src = readFileSync(join(__dirname, '..', '..', 'src', 'editor.ts'), 'utf8');
const allPickers = [...new Set([
  ...[...src.matchAll(/<ha-entity-picker[^>]*?\.configValue=\$\{'([a-z0-9_]+)'\}/g)].map(m => m[1]),
  ...noGetter,
])];

describe('clearing an entity picker removes its key (#99)', () => {
  it('finds the pickers in the source', () => {
    expect(allPickers.length).toBeGreaterThan(40);
    for (const k of noGetter) expect(allPickers).toContain(k);
  });

  for (const key of allPickers) {
    for (const cleared of [undefined, '']) {
      it(`${key}, cleared to ${JSON.stringify(cleared)}`, async () => {
        const el = await editor({ [key]: 'sensor.something' });
        const saved = captureSaved(el);
        el._valueChangedPicker(picker(key, cleared));
        expect(saved()).toBeDefined();
        expect(key in (saved() ?? {})).toBe(false);
      });
    }
  }

  it('does not write into the configuration it was given (#92)', async () => {
    const given = deepFreeze({ type: 'custom:platinum-weather-card-plus-charts', entity_lightning_distance: 'sensor.lightning_distance',
      entity_warning: 'sensor.warning' });
    const el = await editor(given);
    const saved = captureSaved(el);
    expect(() => el._valueChangedPicker(picker('entity_lightning_distance', undefined))).not.toThrow();
    expect('entity_lightning_distance' in (saved() ?? {})).toBe(false);
    expect(saved()?.entity_warning).toBe('sensor.warning');
    expect(given.entity_lightning_distance).toBe('sensor.lightning_distance');
  });
});

describe('a field without a getter is compared with the configuration', () => {
  it('stores a new entity', async () => {
    const el = await editor();
    const saved = captureSaved(el);
    el._valueChangedPicker(picker('entity_lightning_distance', 'sensor.lightning_distance'));
    expect(saved()?.entity_lightning_distance).toBe('sensor.lightning_distance');
  });

  it('skips the entity it already has', async () => {
    const el = await editor({ entity_lightning_distance: 'sensor.lightning_distance' });
    const saved = captureSaved(el);
    el._valueChangedPicker(picker('entity_lightning_distance', 'sensor.lightning_distance'));
    expect(saved()).toBeUndefined();
  });

  it('skips clearing a field that is already empty', async () => {
    const el = await editor();
    const saved = captureSaved(el);
    el._valueChangedPicker(picker('entity_lightning_distance', undefined));
    el._valueChangedPicker(picker('entity_lightning_distance', ''));
    expect(saved()).toBeUndefined();
  });

  it('a number without a getter still clears and still stores', async () => {
    const el = await editor({ option_lightning_max_distance: 30 });
    const saved = captureSaved(el);
    el._valueChangedNumber({ target: { configValue: 'option_lightning_max_distance', value: '' } });
    expect('option_lightning_max_distance' in (saved() ?? {})).toBe(false);
    el._valueChangedNumber({ target: { configValue: 'option_lightning_max_distance', value: '25' } });
    expect(saved()?.option_lightning_max_distance).toBe(25);
  });
});

describe('fields with a getter work as before', () => {
  it('a picker with a getter clears and stores', async () => {
    const el = await editor({ entity_moon: 'sensor.moon' });
    const saved = captureSaved(el);
    el._valueChangedPicker(picker('entity_moon', undefined));
    expect('entity_moon' in (saved() ?? {})).toBe(false);
    el._valueChangedPicker(picker('entity_moon', 'sensor.moon_phase'));
    expect(saved()?.entity_moon).toBe('sensor.moon_phase');
  });

  it('a switch that reports its shown default writes nothing', async () => {
    // option_show_gust_in_wind is on when missing; option_tooltips is off when missing
    const el = await editor();
    const saved = captureSaved(el);
    el._valueChanged({ target: { configValue: 'option_show_gust_in_wind', checked: true } });
    el._valueChanged({ target: { configValue: 'option_tooltips', checked: false } });
    expect(saved()).toBeUndefined();
  });

  it('a switch turned away from its default is stored', async () => {
    const el = await editor();
    const saved = captureSaved(el);
    el._valueChanged({ target: { configValue: 'option_show_gust_in_wind', checked: false } });
    expect(saved()?.option_show_gust_in_wind).toBe(false);
  });

  it('a select that reports its shown default writes nothing, and a new choice is stored', async () => {
    const el = await editor();
    const saved = captureSaved(el);
    el._valueChanged({ target: { configValue: 'option_warning_style' }, detail: { value: 'soft' } });
    expect(saved()).toBeUndefined();
    el._valueChanged({ target: { configValue: 'option_warning_style' }, detail: { value: 'classic' } });
    expect(saved()?.option_warning_style).toBe('classic');
  });

  it('a text field with a getter clears and skips its own value', async () => {
    const el = await editor({ text_card_title: 'Garden' });
    const saved = captureSaved(el);
    el._valueChanged({ target: { configValue: 'text_card_title', value: 'Garden' } });
    expect(saved()).toBeUndefined();
    el._valueChanged({ target: { configValue: 'text_card_title', value: '' } });
    expect('text_card_title' in (saved() ?? {})).toBe(false);
  });
});
