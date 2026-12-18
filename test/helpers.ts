import { beforeEach } from 'vitest';
import type { WeatherCardConfig } from '../src/types';
import { _setLoader, _forgetPacks } from '../src/icon-packs';

// A Home Assistant stub with only what the card actually reads. Anything the
// card touches that isn't here will throw, which is the point: it keeps the
// fake honest about the card's real dependencies.
export interface FakeState {
  state: string;
  attributes?: Record<string, unknown>;
  last_changed?: string;
  last_updated?: string;
  entity_id?: string;
}

export function makeHass(states: Record<string, FakeState> = {}, overrides: Record<string, unknown> = {}) {
  const full: Record<string, FakeState> = {};
  for (const [id, s] of Object.entries(states)) {
    full[id] = {
      entity_id: id,
      last_changed: '2026-08-03T12:00:00+00:00',
      last_updated: '2026-08-03T12:00:00+00:00',
      attributes: {},
      ...s,
    };
  }
  return {
    states: full,
    config: {
      latitude: 43.26,
      longitude: 28.01,
      unit_system: { length: 'km', mass: 'g', temperature: '°C', volume: 'L', pressure: 'Pa', wind_speed: 'm/s', accumulated_precipitation: 'mm' },
      time_zone: 'Europe/Sofia',
      ...(overrides.config as object ?? {}),
    },
    locale: { language: 'en', number_format: 'language', time_format: 'language' },
    language: 'en',
    themes: { darkMode: false },
    localize: (key: string) => key,
    formatEntityState: (stateObj: FakeState) => String(stateObj.state),
    formatEntityAttributeValue: (_s: FakeState, _a: string) => '',
    callWS: async () => ({}),
    connection: {
      // The card subscribes to weather/subscribe_forecast and renders from what
      // comes back. Handing the callback a forecast lets the chart and the strip
      // be tested the way they actually work.
      subscribeMessage: async (
        callback: (e: { type: string; forecast: unknown[] }) => void,
        msg: { type: string; forecast_type?: string },
      ) => {
        if (msg.type === 'weather/subscribe_forecast') {
          const forecast = (overrides.forecast as unknown[]) ?? [];
          // deliver on a later turn, as a real subscription would
          setTimeout(() => callback({ type: msg.forecast_type ?? 'daily', forecast }), 0);
        }
        return () => undefined;
      },
    },
    ...overrides,
  };
}

// The smallest configuration the card will accept without complaining.
export function baseConfig(extra: Partial<WeatherCardConfig> = {}): WeatherCardConfig {
  return {
    type: 'custom:platinum-weather-card-plus-charts',
    card_config_version: 8,
    section_order: ['overview'],
    ...extra,
  } as WeatherCardConfig;
}

// Renders the card and waits for Lit to finish, returning the shadow root.
// The card as the tests reach into it: its public API, and whatever private field a test reads. Each test casts it to the
// shape it needs, so it is typed loosely here.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type CardElement = HTMLElement & { setConfig: (c: WeatherCardConfig) => void; hass: unknown; updateComplete: Promise<unknown> } & any;

export async function renderCard(config: WeatherCardConfig, hass: ReturnType<typeof makeHass>): Promise<CardElement> {
  const el = document.createElement('platinum-weather-card-plus-charts') as CardElement;
  el.setConfig(config);
  el.hass = hass;
  document.body.appendChild(el);
  await el.updateComplete;
  // Forecast data arrives through a subscription callback, i.e. after the first
  // render. Give the timers a turn, then let Lit render again.
  await new Promise((resolve) => setTimeout(resolve, 0));
  await el.updateComplete;
  await el.updateComplete;
  return el;
}

export function textOf(el: HTMLElement, selector: string): string {
  return (el.shadowRoot?.querySelector(selector)?.textContent ?? '').replace(/\s+/g, ' ').trim();
}

export function allText(el: HTMLElement): string {
  // ha-card is a Home Assistant element and renders as an unknown tag here, but
  // its light DOM children are the card's actual content.
  const card = el.shadowRoot?.querySelector('ha-card');
  return ((card ?? el.shadowRoot)?.textContent ?? '').replace(/\s+/g, ' ').trim();
}

export function query(el: HTMLElement, selector: string): Element | null {
  return el.shadowRoot?.querySelector(selector) ?? null;
}

export function queryAll(el: HTMLElement, selector: string): Element[] {
  return Array.from(el.shadowRoot?.querySelectorAll(selector) ?? []);
}

// Builds a daily forecast array in the shape Home Assistant delivers, starting
// today unless told otherwise.
export interface ForecastDay {
  datetime: string;
  condition: string;
  temperature: number;
  templow: number;
  precipitation: number;
  precipitation_probability: number;
  wind_speed: number;
  wind_bearing: number;
  [key: string]: unknown;
}

export function makeForecast(days: number, startOffset = 0): ForecastDay[] {
  const out: ForecastDay[] = [];
  for (let i = 0; i < days; i++) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + startOffset + i);
    out.push({
      datetime: d.toISOString(),
      condition: 'sunny',
      temperature: 20 + i,
      templow: 10 + i,
      precipitation: i,
      precipitation_probability: i * 5,
      wind_speed: 10 + i,
      wind_bearing: 180,
    });
  }
  return out;
}

// The lines of the warning row that the card draws at its top for an entity that is missing.
export function warnings(el: HTMLElement): string[] {
  return Array.from(el.shadowRoot?.querySelectorAll('.config-warning .config-warning-text') ?? [])
    .map((d) => (d.textContent ?? '').trim())
    .filter((t) => t);
}

// What the card remembers between readings lives on the class, per sensor (see the static fields of the card): a test that needs a clean
// slate forgets all of it.
export function forgetSharedState(): void {
  const C = customElements.get('platinum-weather-card-plus-charts') as unknown as Record<string, unknown> | undefined;
  if (!C) return;
  for (const f of ['_cloudSamples', '_cloudBand', '_lastDaylightCloud', '_lastRain', '_gaugeSeen', '_gaugeRain', '_lastCondition', '_airSamples']) {
    (C[f] as Map<string, unknown>).clear();
  }
}

// A choice of the editor made by pressing a picture or a button (2.7): the buttons that carry a configValue, as a select's options did.
// The values they offer, and the one that is chosen (aria-pressed), as the options and the value of a select.
export function choice(box: Element, key: string): { values: string[]; value: string | undefined; button: (v: string) => HTMLElement | undefined } | undefined {
  const buttons = [...box.querySelectorAll('button')].filter((b) => (b as unknown as { configValue?: string }).configValue === key) as HTMLElement[];
  if (!buttons.length) return undefined;
  const val = (b: HTMLElement) => (b as unknown as { value: string }).value;
  return {
    values: buttons.map(val),
    value: buttons.filter((b) => b.getAttribute('aria-pressed') === 'true').map(val)[0],
    button: (v) => buttons.find((b) => val(b) === v),
  };
}

// For the tests that look at what the card decided rather than at what it drew (they came from the review of 2.7): a loose type for the
// card, a clean slate before each test with icon packs that load at once and are empty (unless a test gives a loader of its own), and
// the plan of the effects.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Any = any;
export function clean(): void {
  beforeEach(() => { forgetSharedState(); _forgetPacks(); _setLoader(async () => ({ default: {} })); });
}
export const plan = (el: Any) => el._fxPlan;
