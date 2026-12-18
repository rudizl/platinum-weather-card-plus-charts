import { describe, it, expect, afterEach } from 'vitest';
import '../../src/editor';
import '../../src/platinum-weather-card';
import { sectionNames } from '../../src/types';
import { makeHass } from '../helpers';
import { issue24Config } from '../fixtures/issue-24-config';

// #92: Home Assistant hands setConfig a frozen configuration (Object.freeze, all the way down), and in Safari the editor stopped with
// "Attempted to assign to readonly property" when it tried to write into it. Neither the editor nor the card may write into what they are
// given, or into anything inside it (section_order, the actions): they work on a copy of their own.

function deepFreeze<T>(o: T): T {
  if (o && typeof o === 'object' && !Object.isFrozen(o)) {
    Object.freeze(o);
    for (const v of Object.values(o as Record<string, unknown>)) deepFreeze(v);
  }
  return o;
}

// The configuration in #92, as its screenshot shows it: a short one, no card_config_version, a section_order without extended.
const issue92 = {
  type: 'custom:platinum-weather-card-plus-charts',
  weather_entity: 'weather.sydney',
  entity_sun: 'sun.sun',
  section_order: ['warnings', 'overview', 'slots', 'daily_forecast', 'charts'],
  show_section_charts: true,
  option_show_temperature_chart: true,
  option_show_precipitation_chart: true,
  icon_pack: 'photoreal',
  option_effects: 'subtle',
  entity_hourly: 'weather.sydney_hourly',
  show_section_hourly_forecast: true,
};

// A configuration of the original Platinum Weather Card, with the names it used before they were renamed, and nothing of version 8.
const original = {
  type: 'custom:platinum-weather-card',
  entity_temperature: 'sensor.outside_temperature',
  entity_daytime_high: 'sensor.forecast_max',
  entity_daytime_low: 'sensor.forecast_min',
  entity_current_conditions: 'sensor.icon',
  entity_current_text: 'sensor.summary',
  static_icons: true,
  time_format: '12',
  locale: 'en',
  show_decimals: true,
  show_separator: true,
  slot_l1: 'daytime_high',
  slot_r1: 'daytime_low',
  section_order: ['overview', 'extended', 'slots', 'daily_forecast'],
  tap_action: { action: 'more-info' },
  something_unknown: 1,
};

// Руди's own card on the dashboard Къщичка: everything of version 8, with actions and the whole section_order.
const rudi = {
  type: 'custom:platinum-weather-card-plus-charts', card_config_version: 8,
  weather_entity: 'weather.ivarna103', entity_hourly: 'weather.forecast_varna', entity_sun: 'sun.sun',
  entity_temperature: 'sensor.gw1100a_v2_0_2_outdoor_temperature', entity_humidity: 'sensor.gw1100a_v2_0_2_humidity',
  entity_pressure: 'sensor.gw1100a_v2_0_2_relative_pressure', entity_wind_speed: 'sensor.gw1100a_v2_2_3_wind_speed',
  entity_forecast_max: 'weather.ivarna103', entity_forecast_min: 'weather.ivarna103', entity_cloud_cover: 'weather.forecast_varna',
  daily_forecast_days: 5, daily_extended_forecast_days: 5, daily_forecast_layout: 'horizontal', forecast_type: 'daily',
  hourly_forecast_hours: 48, hourly_forecast_step: 2, icon_pack: 'photoreal', option_effects: 'full', option_effects_area: 'overview',
  option_local_forecast: true, option_forecast_algorithm: 'sager', option_locale: 'bg', option_pressure_decimals: 1,
  option_show_temperature_chart: true, option_show_precipitation_chart: true, overview_layout: 'complete',
  section_order: ['warnings', 'overview', 'extended', 'slots', 'daily_forecast', 'charts'],
  show_section_charts: true, show_section_daily_forecast: true, show_section_extended: true, show_section_hourly_forecast: true,
  show_section_overview: true, show_section_slots: true, show_section_warnings: true,
  slot_l1: 'forecast_min', slot_l2: 'popforecast', slot_l3: 'wind', slot_r1: 'forecast_max', slot_r2: 'humidity', slot_r3: 'wind_gust',
  tap_action: { action: 'navigate', navigation_path: '/lovelace/vremetoto' }, hold_action: { action: 'none' }, double_tap_action: { action: 'none' },
  text_card_title: 'Къщичка', grid_options: { columns: 'full' },
};

const configs: Record<string, Record<string, unknown>> = {
  'the configuration in #92': issue92,
  'an empty one': { type: 'custom:platinum-weather-card-plus-charts' },
  'only a weather_entity': { type: 'custom:platinum-weather-card-plus-charts', weather_entity: 'weather.sydney' },
  'one of the original card': original,
  'the one of #24': issue24Config,
  'Руди\'s': rudi,
};

const hass = () => makeHass({
  'weather.sydney': { state: 'sunny' }, 'weather.sydney_hourly': { state: 'sunny' }, 'weather.ivarna103': { state: 'cloudy' },
  'sun.sun': { state: 'above_horizon', attributes: { elevation: 30 } },
});

type Editor = HTMLElement & { setConfig: (c: unknown) => void; hass: unknown; updateComplete: Promise<unknown>; _subElementEditor?: string };
type Card = HTMLElement & { setConfig: (c: unknown) => void; hass: unknown; updateComplete: Promise<unknown> };
const settle = async (el: { updateComplete: Promise<unknown> }) => {
  await el.updateComplete; await new Promise((r) => setTimeout(r, 0)); await el.updateComplete;
};

afterEach(() => { document.body.innerHTML = ''; });

const PAGES = ['section_overview', 'section_extended', 'section_slots', 'section_daily_forecast', 'section_hourly_forecast', 'section_charts',
  'topic_appearance', 'topic_warnings', 'topic_sky', 'topic_local_forecast', 'topic_card'];

describe('a frozen configuration (#92)', () => {
  for (const [name, config] of Object.entries(configs)) {
    it(`the editor takes ${name} as it is, and leaves it as it was`, async () => {
      const before = structuredClone(config);
      const frozen = deepFreeze(structuredClone(config));
      const el = document.createElement('platinum-weather-card-plus-charts-editor') as Editor;
      const sent: Record<string, unknown>[] = [];
      el.addEventListener('config-changed', (e) => sent.push((e as CustomEvent).detail.config));
      expect(() => el.setConfig(frozen)).not.toThrow();
      el.hass = hass();
      document.body.appendChild(el);
      await settle(el);
      // every page of the editor, drawn from the frozen configuration
      for (const page of PAGES) { el._subElementEditor = page; await settle(el); }
      el._subElementEditor = undefined; await settle(el);
      expect(frozen).toEqual(before);
      // what it sends back is a configuration of its own, with every section in it
      for (const c of sent) expect(Object.isFrozen(c)).toBe(false);
      const last = sent.at(-1) as { section_order?: string[] } | undefined;
      if (last) {
        expect([...(last.section_order ?? [])].sort()).toEqual([...sectionNames].sort());
        expect(last.section_order).not.toBe(frozen.section_order);
      }
    });

    it(`the card takes ${name} as it is, and leaves it as it was`, async () => {
      const before = structuredClone(config);
      const frozen = deepFreeze(structuredClone(config));
      const el = document.createElement('platinum-weather-card-plus-charts') as Card;
      expect(() => el.setConfig(frozen)).not.toThrow();
      el.hass = hass();
      document.body.appendChild(el);
      await settle(el);
      expect(frozen).toEqual(before);
    });
  }

  it('the editor fills in the sections the configuration of #92 does not name, in a copy', async () => {
    const frozen = deepFreeze(structuredClone(issue92));
    const el = document.createElement('platinum-weather-card-plus-charts-editor') as Editor;
    const sent: { section_order: string[] }[] = [];
    el.addEventListener('config-changed', (e) => sent.push((e as CustomEvent).detail.config));
    el.setConfig(frozen);
    expect(sent[0].section_order).toEqual(['warnings', 'overview', 'slots', 'daily_forecast', 'charts', 'extended']);
    expect(frozen.section_order).toEqual(['warnings', 'overview', 'slots', 'daily_forecast', 'charts']);
  });

  it('a section the card does not have is dropped from the copy, not from the input', () => {
    const frozen = deepFreeze({ type: 'custom:platinum-weather-card-plus-charts', section_order: ['overview', 'radar', ...sectionNames.filter((s) => s !== 'overview')] });
    const el = document.createElement('platinum-weather-card-plus-charts-editor') as Editor;
    const sent: { section_order: string[] }[] = [];
    el.addEventListener('config-changed', (e) => sent.push((e as CustomEvent).detail.config));
    expect(() => el.setConfig(frozen)).not.toThrow();
    expect(sent[0].section_order).toEqual(['overview', ...sectionNames.filter((s) => s !== 'overview')]);
    expect(frozen.section_order).toContain('radar');
  });

  it('one section in place of another, the same length: the copy has the card\'s; a whole order is taken as it is, with nothing sent', () => {
    const swapped = deepFreeze({ type: 'custom:platinum-weather-card-plus-charts', section_order: ['warnings', 'overview', 'radar', 'slots', 'daily_forecast', 'charts'] });
    const el = document.createElement('platinum-weather-card-plus-charts-editor') as Editor;
    const sent: { section_order: string[] }[] = [];
    el.addEventListener('config-changed', (e) => sent.push((e as CustomEvent).detail.config));
    el.setConfig(swapped);
    expect(sent).toHaveLength(1);
    expect(sent[0].section_order).toEqual(['warnings', 'overview', 'slots', 'daily_forecast', 'charts', 'extended']);
    el.setConfig(deepFreeze(structuredClone(rudi)));
    expect(sent).toHaveLength(1);
  });

  it('the order the editor gives a configuration without one is its own, not the list the card keeps', () => {
    const list = [...sectionNames];
    const el = document.createElement('platinum-weather-card-plus-charts-editor') as Editor;
    const sent: { section_order: string[] }[] = [];
    el.addEventListener('config-changed', (e) => sent.push((e as CustomEvent).detail.config));
    el.setConfig(deepFreeze({ type: 'custom:platinum-weather-card-plus-charts' }));
    expect(sent[0].section_order).toEqual(list);
    expect(sent[0].section_order).not.toBe(sectionNames);
    // the configuration it sent comes back to it, as Home Assistant does, frozen
    el.setConfig(deepFreeze(sent[0]));
    expect(sectionNames).toEqual(list);
    expect(Object.isFrozen(sectionNames)).toBe(false);
  });

  it('emptying a number field takes the key out of a copy, not out of the input', async () => {
    const frozen = deepFreeze({ ...rudi });
    const el = document.createElement('platinum-weather-card-plus-charts-editor') as Editor & { _valueChangedNumber: (ev: unknown) => void };
    const sent: Record<string, unknown>[] = [];
    el.addEventListener('config-changed', (e) => sent.push((e as CustomEvent).detail.config));
    el.setConfig(frozen);
    el.hass = hass();
    expect(() => el._valueChangedNumber({ target: { configValue: 'hourly_forecast_hours', value: '' } })).not.toThrow();
    expect(frozen.hourly_forecast_hours).toBe(48);
    expect(sent.at(-1)).not.toHaveProperty('hourly_forecast_hours');
  });
});
