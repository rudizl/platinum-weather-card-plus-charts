/* eslint-disable no-var */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { LitElement, html, TemplateResult, css, PropertyValues, CSSResult, unsafeCSS } from 'lit';
import { customElement, property, state } from 'lit/decorators';
import { HomeAssistant, LovelaceCardEditor, getLovelace, debounce, hasAction, handleAction, fireEvent } from 'custom-card-helpers';
import { stringComputeStateDisplay } from './compute_state_display';

//tjl add ifDefined in support of tap action
import { ifDefined } from "lit/directives/if-defined";
import { unsafeHTML } from "lit/directives/unsafe-html";
import { effectPlan, effectsTemplate, effectsBackground, applyEffectRates, EFFECTS_CSS, EffectPlan, EffectsArea } from './effects';

//tjl add HassFormatentity state formatting
//  This is the new method for formatting state data to the user and includes localization from user's profile.
//  https://developers.home-assistant.io/blog/2023/08/29/hass-format-state/
//  https://developers.home-assistant.io/docs/frontend/data/#entity-state-formatting
import type { timeFormat, WeatherCardConfig, HassFormatEntityState } from './types';

//tjl add subscribeForecast, ForecastEvent in support of 2023.9 method of getting forecasts data.
//  From  https://github.com/bramkragten/weather-card/blob/master/dist/weather-card.js
import { ForecastEvent, subscribeForecast, getForecast, ForecastAttribute } from './weather';

import { CARD_VERSION, SLOT_DEFAULTS } from './const';
import { sectionNames } from './types';
import { tCard, tMoonPhase, tSager, tUnit, tWarning, tWindDirections, tZambretti } from './translations';
import { zambrettiLetter, pressureToHpa, seaLevelPressure, windSpeedToKmh, tidalTrendHpaPerHour, cloudCoverFraction, cloudCoverOktas, sunElevation } from './zambretti';
import { hazardsNamedIn, typeCovers, WARNING_ICONS } from './warning_hazards';
import { sagerForecast } from './sager';
import { iconData, failedPacks } from './icon-packs';
import { kmPer } from './distance';
import { AIR_BANDS, AIR_COLOURS, POOR, airBand, microgramsPer, Pollutant } from './air';


// What the overview and the slots read their figures from: today's condition, the
// measurements, and today's high and low. A card that has a weather_entity takes
// each of these it leaves empty from that entity, which the card can already read
// for every one of them; see setConfig().
const MEASUREMENT_KEYS = [
  'entity_forecast_icon', 'entity_temperature', 'entity_apparent_temp', 'entity_humidity',
  'entity_pressure', 'entity_visibility', 'entity_wind_bearing', 'entity_wind_speed',
  'entity_wind_gust', 'entity_uv_index', 'entity_dew_point',
  'entity_forecast_min', 'entity_forecast_max', 'entity_pop', 'entity_pos',
] as const;

// The provider's sky for the night, when the pyranometer cannot help: a fallback, not a measurement of the station. It is filled in only when
// none of the measurements is another entity's, and naming it is no choice about them.
const FALLBACK_KEYS = ['entity_cloud_cover'] as const;

// From the mildest weather to the worst, for choosing the one that stands for a
// group of hours: a three-hour column that had rain in it should not show the
// sunny hour it happens to start on.
const WEATHER_SEVERITY = [
  'clear-night', 'sunny', 'partlycloudy', 'cloudy', 'fog', 'windy-variant', 'windy',
  'hail', 'snowy', 'snowy-rainy', 'rainy', 'pouring', 'lightning', 'lightning-rainy', 'exceptional',
] as const;

// The six keys the daily forecast strip reads each day from. For a weather entity
// they are all that entity; for per-day sensors, each is the first of a numbered series.
const FORECAST_DAY_KEYS = [
  'entity_forecast_icon_1', 'entity_summary_1', 'entity_forecast_min_1',
  'entity_forecast_max_1', 'entity_pop_1', 'entity_pos_1',
] as const;

// The figures of a forecast entry. Each is a number or it is missing: a provider that has no chance of rain for a day sends
// null (DWD, when it reads MOSMIX_S, which has none at all), and some send text. Read as numbers, both came out as NaN (#133).
const NUMERIC_FORECAST_KEYS = new Set([
  'temperature', 'templow', 'apparent_temperature', 'dew_point', 'humidity', 'pressure', 'precipitation',
  'precipitation_probability', 'wind_speed', 'wind_gust_speed', 'uv_index', 'cloud_coverage',
]);

// A figure from a forecast or a sensor state, or undefined when there is none: null, nothing, and text that is not a number,
// such as "12 %" or "unknown", are missing and the card shows its dashes for them, never NaN (#133).
export function forecastNumber(value: unknown): number | undefined {
  if (value === undefined || value === null) return undefined;
  if (typeof value === 'number') return Number.isFinite(value) ? value : undefined;
  if (typeof value !== 'string' || value.trim() === '') return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
}

// A chance of rain as the card writes it: the whole percent, or the dashes when there is none.
function percentOrDashes(value: unknown): number | string {
  const n = forecastNumber(value);
  return n === undefined ? '---' : Math.round(n);
}

// One value of a forecast entry: missing when the provider sent null, or, for a figure, anything that is not a number.
function forecastValue(entry: Record<string, unknown> | undefined, key: string): unknown {
  const v = entry?.[key];
  if (v === undefined || v === null) return undefined;
  if (NUMERIC_FORECAST_KEYS.has(key) && forecastNumber(v) === undefined) return undefined;
  return v;
}


/* eslint no-console: 0 */
console.info(
  `%c  PLATINUM-WEATHER-CARD-TL  \n%c  Version ${CARD_VERSION}          `,
  'color: orange; font-weight: bold; background: black',
  'color: white; font-weight: bold; background: dimgray',
);

// A new card made of nothing but a weather entity: the overview, the slots, the days
// and the charts, which is everything that can be drawn from it alone. Shared by the
// card picker's two ways in, the stub (By card) and the suggestion (By entity).
// Since 2.7 a new card also starts with what 2.7 is for (Руди, 9 November): the warnings
// on top (they take no room until there is one), the photoreal pictures, the light
// weather effects over the overview, and the hours beside the days when the provider has
// them. Only a new card: a configuration that exists is not touched.
function weatherEntityCard(hass: HomeAssistant | undefined, entity: string, withHours = true): Record<string, unknown> {
  const hours = withHours && ((forecastFeatures(hass, entity) ?? 0) & 2) === 2;
  return {
    weather_entity: entity,
    ...(hass?.states?.['sun.sun'] ? { entity_sun: 'sun.sun' } : {}),
    section_order: ['warnings', 'overview', 'slots', 'daily_forecast', 'charts'],
    show_section_charts: true,
    option_show_temperature_chart: true,
    option_show_precipitation_chart: true,
    icon_pack: 'photoreal',
    option_effects: 'subtle',
    ...(hours ? { entity_hourly: entity, show_section_hourly_forecast: true } : {}),
  };
}

// The forecast types a weather entity says it can do (the bits of supported_features:
// 1 daily, 2 hourly, 4 twice daily), or undefined where it does not say.
function forecastFeatures(hass: HomeAssistant | undefined, entity: string): number | undefined {
  const features = hass?.states?.[entity]?.attributes?.supported_features;
  return typeof features === 'number' ? features : undefined;
}

// This puts your card into the UI card picker dialog
(window as any).customCards = (window as any).customCards || [];
(window as any).customCards.push({
  type: 'platinum-weather-card-plus-charts',
  name: 'Platinum Weather Card Plus Charts',
  description: 'An fully customisable weather card with a GUI configuration',
  // a live preview in the picker, from getStubConfig() below
  preview: true,
  // Home Assistant 2026.6 asks every card this when an entity is picked in
  // "Add to dashboard > By entity", and lists the ones that answer under Community.
  // It must answer at once, and should say nothing for an entity it cannot make
  // sense of, or the picker fills with cards that mean nothing there.
  getEntitySuggestion: (hass: HomeAssistant, entityId: string) => {
    if (typeof entityId !== 'string' || entityId.split('.')[0] !== 'weather') return null;
    const features = forecastFeatures(hass, entityId);
    // no daily forecast, no strip and no charts: a card of that would be mostly empty
    if (features !== undefined && (features & 1) === 0) return null;
    // the first of the two is the days alone, as its label says; the second has the hours too
    const card = { type: 'custom:platinum-weather-card-plus-charts', ...weatherEntityCard(hass, entityId, false) };
    if (features !== undefined && (features & 2) === 2) {
      return [
        { label: 'Daily forecast and charts', config: card },
        { label: 'Daily and hourly forecast', config: { ...card, entity_hourly: entityId, show_section_hourly_forecast: true } },
      ];
    }
    return { config: card };
  },
});


@customElement('platinum-weather-card-plus-charts')
export class PlatinumWeatherCard extends LitElement {
  //tjl from bramkragten
  static get properties() {
    return {
      _config: {},
      _forecastEvent: {},
      hass: {},
    };
  }

  public static async getConfigElement(): Promise<LovelaceCardEditor> {
    await import('./editor');
    return document.createElement('platinum-weather-card-plus-charts-editor') as LovelaceCardEditor;
  }

  // What the card picker puts in a new card, and previews: a weather entity and the
  // sections that need nothing else, which is the overview, the slots, the days and
  // the charts. Home Assistant passes the entities no card on the dashboard uses
  // yet, then the ones that are already used; with none to offer there is nothing to
  // preview, and the card is left empty for the editor, as before.
  public static getStubConfig(hass?: HomeAssistant, unused?: string[], used?: string[]): Record<string, unknown> {
    const states = hass?.states ?? {};
    const ids = Object.keys(states).length > 0 ? Object.keys(states) : [...(unused ?? []), ...(used ?? [])];
    const weather = ids.filter((id) => id.startsWith('weather.'));
    const free = new Set(unused ?? []);
    // prefer one that can do days (the daily bit of supported_features): the strip and the charts are made of them
    const days = (id: string) => ((forecastFeatures(hass, id) ?? 0) & 1) === 1;
    // and, among those, one the dashboard does not show yet: a second card of the
    // same forecast is rarely what someone adding a weather card has in mind
    const entity = weather.find((id) => days(id) && free.has(id))
      ?? weather.find(days)
      ?? weather.find((id) => free.has(id))
      ?? weather[0];
    if (!entity) return {};
    return weatherEntityCard(hass, entity);
  }

  //tjl copied from HA front-end.  Supports subscribing to weather forecast events.
  //  https://github/homeassistant/frontend/src/panels/lovelace/cards/hui-weather-forecast-card.ts
  @state() private _subscribed?: Promise<() => void>;
  // The state of the weather entity when Home Assistant refused its forecast; not reactive, see _subscribeForecastEvents.
  private _refusedFor?: unknown;
  // The same for the hourly forecast: the state of the hourly entity when Home Assistant refused its forecast; not reactive, see _subscribeHourly.
  private _hourlyRefusedFor?: unknown;
  @state() private _forecastEvent?: ForecastEvent;
  // A second, independent subscription. The hourly section reads its own weather
  // entity rather than a second forecast type from the same one: most people
  // already have two providers, and one of them is often better at hours than
  // the one they prefer for days. It also keeps this clear of the daily
  // subscription entirely, which is the part that already works.
  @state() private _hourlySubscribed?: Promise<() => void>;
  @state() private _hourlyEvent?: ForecastEvent;
  // Which of the two the reader is looking at. Deliberately not config: it is a
  // glance, not a preference, and writing it to the dashboard on every tap
  // would be both surprising and slow.
  @state() private _showHourly = false;

  // https://lit.dev/docs/components/properties/
  @property({ attribute: false }) public hass!: HomeAssistant;

  @state() private _config!: WeatherCardConfig;

  private _resizeObserver!: ResizeObserver;

  @state() private _cardWidth = 492;

  // Local forecast smoothing state (not reactive on purpose)
  private _zamTrendCat: 'rising' | 'steady' | 'falling' = 'steady';
  private _zamShownKey: string | null = null;
  private _zamCandidateKey: string | null = null;
  private _zamCandidateTs = 0;
  private _windSamples: { t: number; deg: number }[] = [];
  // Static, not per-instance: the sky is the same for every card of the same
  // pyranometer. Per-instance buffers meant two cards averaged different sample
  // sets from different start times and settled into different hysteresis
  // bands, so one showed sun while the other showed cloud. Kept per sensor (by
  // entity_solar_radiation, entity_rain_rate, the gauge, the weather entity):
  // once for the whole page, a card that measures no sky showed another
  // station's, and a dry gauge gave Sager another gauge's shower.
  private static _cloudSamples = new Map<string, { t: number; f: number }[]>();
  private static _cloudBand = new Map<string, number>();
  // The last cloud reading taken while the sun was high enough to trust it.
  // Static for the same reason the buffer is: it describes the sky, not a card.
  private static _lastDaylightCloud = new Map<string, { t: number; f: number }>();
  // When it last rained, so a gap between showers does not read as fine weather.
  private static _lastRain = new Map<string, { t: number; rate: number }>();
  // The keys supplied from weather_entity rather than set by the user.
  private _impliedKeys = new Set<string>();
  // The last real gauge reading, for the icon: see _gaugeRateForIcon().
  private static _gaugeSeen = new Map<string, { t: number; rate: number }>();
  // the local forecast in two parts: the forecast itself, drawn large, and what follows it (the sky, the wind, the temperature, the pressure),
  // drawn small under it. On a day when Sager foresaw a change of both wind and temperature, four sentences in large type took half the card.
  private _forecastSplit: { main: string; details: string } | null = null;
  // the readings of a particulate sensor in the last hour, in µg/m³, one in 30 s however many cards ask: the warning goes by their mean
  private static _airSamples = new Map<string, { t: number; v: number }[]>();
  // The last time the gauge read above zero, and what it read; see _gaugeRateForIcon().
  private static _gaugeRain = new Map<string, { t: number; rate: number }>();
  // The last real condition of the weather entity behind the icon; see forecastIcon.
  private static _lastCondition = new Map<string, { t: number; state: string }>();

  private _error: string[] = [];

  //tjl added. 
  //  forecast1 is THE entity to subscribe for weather forecast events
  private forecast1!: ForecastAttribute[] | undefined;
  private hassExtended!: HassFormatEntityState;

  // The sections view: the width the card has always had there (all twelve columns, which
  // is what a card that says nothing gets), rows that follow the content, and a floor
  // under the width, so that it cannot be dragged down to something unreadable.
  public getGridOptions() {
    return { columns: 12, rows: 'auto', min_columns: 6 };
  }

  public getCardSize(): number {


    // Get the heights of each section
    const overiewSectionHeight = this._getCardSizeOverviewSection();
    const extendedSectionHeight = this._getCardSizeExtendedSection();
    const slotsSectionHeight = this._getCardSizeSlotsSection();
    const dailyForecastSectionHeight = this._getCardSizeDailyForecastSection();

    // Estimate the card height in pixels
    // Start with the value of the top/bottom borders (minimum card height) and add all the section heights
    const cardHeight = 16 + overiewSectionHeight + extendedSectionHeight + slotsSectionHeight + dailyForecastSectionHeight;

    // Now calculate an estimated cardsize
    const cardSize = Math.ceil(cardHeight / 50);


    return cardSize;
  }

  // https://lit.dev/docs/components/properties/#accessors-custom
  public setConfig(config: WeatherCardConfig): void {
    if (!config) {
      throw new Error('Invalid configuration');
    }

    // ── Entity ID format: domain.object_id ─────────────────────────────────
    const entityIdPattern = /^[a-z0-9_]+\.[a-z0-9_]+$/;
    const entityFields = [
      'weather_entity', 'entity_temperature', 'entity_apparent_temp',
      'entity_forecast_icon', 'entity_summary', 'entity_extended',
      'entity_humidity', 'entity_pressure', 'entity_visibility',
      'entity_wind_bearing', 'entity_wind_speed', 'entity_wind_gust',
      'entity_wind_speed_kt', 'entity_wind_gust_kt',
      'entity_temp_next', 'entity_temp_following',
      'entity_forecast_max', 'entity_forecast_min',
      'entity_observed_max', 'entity_observed_min',
      'entity_fire_danger', 'entity_pop', 'entity_pos',
      'entity_sun', 'entity_moon', 'entity_uv_alert_summary',
      'entity_rainfall', 'entity_update_time',
    ] as const;
    for (const field of entityFields) {
      const value = config[field as keyof WeatherCardConfig];
      if (value && typeof value === 'string' && !entityIdPattern.test(value)) {
        throw new Error(
          `platinum-weather-card-plus-charts: "${field}" has invalid entity ID format: "${value}". ` +
          `Expected format: domain.object_id (e.g. sensor.temperature).`
        );
      }
    }

    // ── section_order: only valid section names ────────────────────────────
    const validSections = ['warnings', 'overview', 'extended', 'slots', 'daily_forecast', 'charts'];
    if (config.section_order) {
      if (!Array.isArray(config.section_order)) {
        throw new Error('platinum-weather-card: section_order must be an array.');
      }
      for (const section of config.section_order) {
        if (!validSections.includes(section)) {
          throw new Error(
            `platinum-weather-card-plus-charts: invalid section "${section}" in section_order. ` +
            `Valid values: ${validSections.join(', ')}.`
          );
        }
      }
    }

    // ── daily_forecast_days: integer 1–7 ──────────────────────────────────
    if (config.daily_forecast_days !== undefined) {
      const days = Number(config.daily_forecast_days);
      if (!Number.isInteger(days) || days < 1 || days > 7) {
        throw new Error(
          `platinum-weather-card-plus-charts: daily_forecast_days must be an integer between 1 and 7, got "${config.daily_forecast_days}".`
        );
      }
    }

    if (config.test_gui) {
      getLovelace().setEditMode(true);
    }

    this._config = {
      name: 'Weather',
      forecast_type: 'daily',  // default if not provided
      ...config,
      // The README documents this order as the default, but only the editor ever
      // wrote it: a card configured in YAML without section_order rendered as an
      // empty frame with no warning. The card's own copy only, never written back.
      section_order: config.section_order ?? [...sectionNames],
    };

    // A weather_entity on its own is a complete instruction: the strip's six
    // per-day keys can only ever be that entity when the data comes from it, and
    // leaving them out gave an empty strip with nothing to say why (#24). So when
    // the user has set none of them, they are the weather entity — in the card's
    // own copy of the configuration, never written back. Where the icon is set, to
    // a sensor or to a weather entity, the user has chosen and nothing is filled in;
    // without the icon there is no strip, so the empty ones are filled (#133).
    //
    // The measurements are filled in one by one: each that the user left empty is
    // the weather entity's temperature, humidity and so on. They used to follow the
    // rule of the strip, so that one sensor set (a barometer, say) left all the
    // others empty, and the card lost its temperature and its icon, which was a
    // large warning triangle. A station that names all its sensors is unchanged.
    this._impliedKeys = new Set<string>();
    const cfg = this._config as unknown as Record<string, unknown>;
    const fill = (k: string) => {
      if (cfg[k]) return;
      cfg[k] = cfg.weather_entity;
      this._impliedKeys.add(k);
    };
    if (cfg.weather_entity) {
      if (!FORECAST_DAY_KEYS.some((k) => cfg[k])) FORECAST_DAY_KEYS.forEach(fill);
      // The strip draws a day only where it has an icon for it, and ends at the first day without one. A card that names a
      // series for one of the others (the chance of rain from sensor.x_1, sensor.x_2 ...) and no icon had no strip at all
      // (#133). The icon and whatever else it leaves empty are the weather entity's; a series it names stays its own.
      else if (!cfg.entity_forecast_icon_1) FORECAST_DAY_KEYS.forEach(fill);
      // where any measurement is a station's, the provider's sky is the hourly entity's first (see providerCloudFraction), and that order
      // is kept: the fallback is filled in only when no measurement is another entity's
      MEASUREMENT_KEYS.forEach(fill);
      if (!MEASUREMENT_KEYS.some((k) => cfg[k] && cfg[k] !== cfg.weather_entity)) FALLBACK_KEYS.forEach(fill);
    }

    // sun.sun is the only sun entity Home Assistant has, so a card that names none
    // means it. Every reader checks the entity exists, so where the sun
    // integration is not loaded this behaves exactly as no entity_sun did.
    if (!cfg.entity_sun) {
      cfg.entity_sun = 'sun.sun';
      this._impliedKeys.add('entity_sun');
    }
  }


  //tjl from bramkragten's weather-card 
  //  Change bramkragtent config check for "forecast" to "weather_entity"
  //  weather_entity is a new config. It is THE weather entity used to get forecast data
  // The forecast type the strip and the charts read: what is configured, except that
  // 'hourly' means daily here. Asking for one type and comparing what arrives with
  // another would throw the forecast away.
  private get _stripForecastType(): 'daily' | 'twice_daily' | undefined {
    const type = this._config?.forecast_type;
    return (type === 'hourly' ? 'daily' : type) as 'daily' | 'twice_daily' | undefined;
  }

  _needForecastSubscription() {
    return (
      this._config &&
      this._config.weather_entity &&
      this._config.forecast_type &&
      this._config.forecast_type !== "legacy"
    );
  }

  //tjl copy from bramkragten's weather-card
  _unsubscribeForecastEvents() {
    if (this._subscribed) {
      // a refused subscription has nothing to end, and its refusal was handled where it was made
      this._subscribed.then((unsub) => unsub(), () => undefined);
      this._subscribed = undefined;
    }
  }


  //tjl copy/modified from bramkragten weather-card
  async _subscribeForecastEvents() {
    this._unsubscribeForecastEvents();
    if (
      !this.isConnected ||
      !this.hass ||
      !this._config ||
      !this._needForecastSubscription()
    ) {
      return;
    }

//  //tjl - from bramkragten's weather card. Couldn't get this to build
//  this._subscribed = this.hass.connection.subscribeMessage(
//    (event) => {
//      this._forecastEvent = event;
//    },
//    {
//      type: "weather/subscribe_forecast",
//      forecast_type: this._config.forecast_type,
//      entity_id: this._config.weather_entity,
//    }
//  );
    //tjl - but could build this.  
    //  https://github/homeassistant/frontend/src/panels/lovelace/cards/hui-weather-forecast-card.ts
    //  Change "entity" (?:string) to new weather_entity type (string only)
    //  Note: forecast_type required to be set.
    //  Note: forecast_type daily supported by this card but not hourly nor twice_daily 
    if (!this.hass || !this._config) return;
    // The strip takes one forecast entry for each day (two, day and night, for
    // twice_daily), so hourly data — up to 24 entries a day — leaves it empty (#24).
    // 'hourly' is still accepted in a stored configuration, and read as daily; the
    // hours have a view and a subscription of their own, to entity_hourly.
    //
    // Home Assistant refuses a subscription to an entity it does not have (an
    // integration not loaded yet, or failed): ask when it is there, and after a
    // refusal ask again only when the entity has changed. Asking on every update
    // would be a loop, since the refusal clears _subscribed, which updates the
    // card (#23 was that loop, for the hourly one).
    const entity = this._config.weather_entity;
    const stateObj = this.hass.states[entity];
    if (!stateObj || stateObj === this._refusedFor) return;
    const type = this._stripForecastType;
    const subscribed = subscribeForecast(
      this.hass,
      entity,
      type as "daily" | "twice_daily",
      (event) => {
        this._forecastEvent = event;
      }
    );
    this._subscribed = subscribed;
    subscribed.catch(() => {
      this._refusedFor = stateObj;
      if (this._subscribed === subscribed) this._subscribed = undefined;
    });
  }


  _unsubscribeHourly() {
    if (this._hourlySubscribed) {
      // a refused subscription has nothing to end, and its refusal was handled where it was made
      this._hourlySubscribed.then((unsub) => unsub(), () => undefined);
      this._hourlySubscribed = undefined;
    }
  }

  async _subscribeHourly() {
    this._unsubscribeHourly();
    const entity = this._config?.entity_hourly;
    if (!this.isConnected || !this.hass || !this._config || !entity) return;
    // Home Assistant refuses a subscription to an entity that is not provided (an integration that is off or has not loaded yet: its entity is
    // then in the states as unavailable). Ask when the entity is there, and after a refusal ask again only when the entity has changed: a
    // refusal kept as the subscription was never asked for again (the hours stayed empty until the page was reloaded), and asking on every
    // update would be a loop, since the refusal clears _hourlySubscribed, which updates the card (#23).
    const stateObj = this.hass.states[entity];
    if (!stateObj || stateObj === this._hourlyRefusedFor) return;
    const subscribed = subscribeForecast(
      this.hass, entity, 'hourly', (event) => { this._hourlyEvent = event; },
    );
    this._hourlySubscribed = subscribed;
    subscribed.catch(() => {
      this._hourlyRefusedFor = stateObj;
      if (this._hourlySubscribed === subscribed) this._hourlySubscribed = undefined;
    });
  }

  // The hours the section will draw, trimmed to the configured span. Unlike the
  // daily forecast this counts from now rather than from a date, so entries
  // already in the past are dropped first — a provider that updates hourly
  // leaves the current hour in place for most of it.
  get hourlyForecast(): ForecastAttribute[] | undefined {
    const data = this._hourlyEvent?.forecast;
    if (!data?.length) return undefined;
    const hours = Number(this._config?.hourly_forecast_hours);
    const span = isFinite(hours) && hours > 0 ? Math.min(hours, 48) : 12;
    const cutoff = Date.now() - 3600000;
    const upcoming = data.filter((f) => new Date(f.datetime).getTime() >= cutoff);
    const window = (upcoming.length ? upcoming : data).slice(0, span);

    // A step thins the columns rather than shortening the span: a day at
    // three-hourly is the same eight columns as eight hours at one, and tells
    // you a great deal more. The first entry is always kept, since it is the
    // hour you are standing in.
    const step = Number(this._config?.hourly_forecast_step);
    if (!isFinite(step) || step <= 1) return window;
    const n = Math.round(step);
    // Taking every nth hour loses what happens in the others: three-hourly, the rain
    // that falls in the two skipped hours is not shown at all. Grouping them keeps it,
    // and is a choice because it changes what an existing step shows.
    if (this._config?.option_hourly_group !== true) return window.filter((_, i) => i % n === 0);
    const groups: ForecastAttribute[] = [];
    for (let i = 0; i < window.length; i += n) groups.push(PlatinumWeatherCard._mergeHours(window.slice(i, i + n)));
    return groups;
  }

  // The entries of the first `days` dates of a forecast that is in order of time, however many entries a date has.
  private static _firstDates(entries: ForecastAttribute[], days: number): ForecastAttribute[] {
    const seen = new Set<string>();
    const out: ForecastAttribute[] = [];
    for (const e of entries) {
      const date = new Date(e.datetime).toDateString();
      if (!seen.has(date)) {
        if (seen.size >= days) break;
        seen.add(date);
      }
      out.push(e);
    }
    return out;
  }

  // One entry standing for a run of hours. It keeps the time and the temperature of
  // the hour it starts on; the rain is added up, the wind takes the strongest, and the
  // weather is the worst of the group. Whatever the provider does not give stays absent.
  private static _mergeHours(group: ForecastAttribute[]): ForecastAttribute {
    if (group.length === 1) return group[0];
    const numbers = (pick: (f: ForecastAttribute) => unknown): number[] =>
      group.map((f) => { const v = pick(f); return v === undefined || v === null || v === '' ? NaN : Number(v); }).filter((v) => isFinite(v));
    const rain = numbers((f) => f.precipitation);
    const chance = numbers((f) => f.precipitation_probability);
    const wind = numbers((f) => f.wind_speed);
    const rank = (c?: string): number => Math.max(WEATHER_SEVERITY.indexOf(c as never), 0);
    const worst = group.reduce((a, b) => (rank(b.condition) > rank(a.condition) ? b : a));
    return {
      ...group[0],
      ...(worst.condition !== undefined ? { condition: worst.condition } : {}),
      ...(rain.length ? { precipitation: rain.reduce((a, b) => a + b, 0) } : {}),
      ...(chance.length ? { precipitation_probability: Math.max(...chance) } : {}),
      ...(wind.length ? { wind_speed: String(Math.max(...wind)) } : {}),
    };
  }

  //tjl from bramkragten's weather-card
  // Stable bound references so removeEventListener can find them
  private _boundPointerDown = this._onPointerDown.bind(this);
  private _boundPointerCancel = this._onPointerCancel.bind(this);
  private _boundCardClick = this._onCardClick.bind(this);

  connectedCallback() {
    super.connectedCallback();
    this._fxBgRead = false; // another view, perhaps another theme
    if (this.hasUpdated && this._config && this.hass) {
      this._subscribeForecastEvents();
      this._subscribeHourly();
    }
    this.addEventListener('pointerdown', this._boundPointerDown);
    this.addEventListener('pointercancel', this._boundPointerCancel);
    this.addEventListener('click', this._boundCardClick);
  }


  //tjl from bramkragten's weather-card
  disconnectedCallback() {
    super.disconnectedCallback();
    this._unsubscribeForecastEvents();
    this._unsubscribeHourly();
    this.removeEventListener('pointerdown', this._boundPointerDown);
    this.removeEventListener('pointercancel', this._boundPointerCancel);
    this.removeEventListener('click', this._boundCardClick);
    clearTimeout(this._pHoldTimer); clearTimeout(this._clickTimer);
  }


  // https://lit.dev/docs/components/lifecycle/#reactive-update-cycle-performing
  // tjl - tweak to match forecastEvent checks in hasConfigOrEntityChanged in bramkragten's weather-card
  //   See also: https://github.com/home-assistant/frontend/blob/dev/src/panels/lovelace/common/has-changed.ts
  protected shouldUpdate(changedProps: PropertyValues): boolean {
    if (!this._config) {
      return false;
    }
    //tjl from hasConfigOrEntityChanged
    if (changedProps.has("_config") || changedProps.has("_forecastEvent")) {
      return true;
    }

    //tjl from hasConfigOrEntityChanged w. inverted logic
    if (changedProps.has("hass")) {
      return true;
    }

    const oldHass = changedProps.get("hass") as HomeAssistant || undefined;

    if (
      !oldHass ||
      oldHass.themes !== this.hass.themes ||
      oldHass.locale !== this.hass.locale
    ) {
      return true;
    }



    // Check if any entities mentioned in the config have changed
    if (Object.keys(this._config).every(entity => {
      if (entity.match(/^entity_/) !== null) {
        if (oldHass.states[this._config[entity]] !== this.hass.states[this._config[entity]]) {
          return false;
        }
      }
      return true;
    }) === false) {
      return true;
    }

    // check if any of the calculated forecast entities have changed, but only if the daily slot is shown
    if (this._config.show_section_daily_forecast) {
      const days = this._config.daily_forecast_days || 5;
      for (const entity of ['entity_forecast_icon_1', 'entity_summary_1', 'entity_forecast_min_1', 'entity_forecast_max_1', 'entity_pop_1', 'entity_pos_1']) {
        if ((this._config[entity] !== undefined) && (this._config[entity].match('^weather.') === null)) {
          // check there is a number in the name
          const start = this._config[entity].match(/(\d+)(?!.*\d)/g);
          if (start) {
            // has a number so now check all the extra entities exist
            for (var _i = 1; _i < days; _i++) {
              const newEntity = this._config[entity].replace(/(\d+)(?!.*\d)/g, Number(start) + _i);
              if (oldHass.states[newEntity] !== this.hass.states[newEntity]) {
                return true;
              }
            }
          }
        }
      }
    }

    return changedProps.has('config');
  }

  //tjl from bramkragten's weather-card (forecast subscription) + slot tap marking
  protected updated(changedProps: PropertyValues): void {
    super.updated(changedProps);
    if (!this.hass || !this._config) {
      return;
    }
    // the weather behind the card: its speeds are set on the animations already running
    // every layer of the card, not only the first: a layout with more than one would leave the others at the default pace
    if (this._fxPlan) { const plan = this._fxPlan; this.shadowRoot?.querySelectorAll('.fx').forEach((fx) => applyEffectRates(fx, plan)); }
    if (this._fxPlan) this._readFxBackground();
    if (changedProps.has("_config") || !this._subscribed) {
      this._subscribeForecastEvents();
    }
    // Its own condition, not _subscribed's: that is only ever set when there is
    // a weather_entity to subscribe to (and a forecast_type other than legacy).
    // Without one it stays unset, so hanging this off it re-issued the hourly
    // subscription after every update — and each re-issue is itself a state
    // change that schedules the next update. A browser tab, not a test, found
    // that (#23). It still retries on every update until the hourly entity
    // exists, which is the point of not subscribing only once up front.
    if (changedProps.has("_config") || !this._hourlySubscribed) {
      this._subscribeHourly();
    }
    // mark tappable slots so CSS can show a pointer cursor only where a tap will work
    this.renderRoot.querySelectorAll('li[data-slot]').forEach((el) => {
      const li = el as HTMLElement;
      li.classList.toggle('slot-tappable', this._slotTapEntity(li.dataset.slot || '') !== null);
    });
  }

  protected firstUpdated(): void {
    this._resize();
    this._attachObserver();
  }

  private _attachObserver() {
    if (!this._resizeObserver) {
      this._resizeObserver = new ResizeObserver(
        debounce(() => this._resize(), 250, false)
      );
    }
    // Watch for changes in size
    const card = this.shadowRoot?.querySelector('ha-card');
    // If we show an error or warning there is no ha-card
    if (!card) {
      return;
    }
    // this._resizeObserver.observe(card);
    this._resizeObserver.observe(this);
  }

  private _resize() {
    if (!this.isConnected) {
      return;
    }

    const card = this.shadowRoot?.querySelector('ha-card');
    if (!card) return;
    this._cardWidth = card.getBoundingClientRect().width;
  }

  private _checkForErrors(): boolean {
    this._error = [];
    Object.keys(this._config).forEach(entity => {
      if (entity.match(/^entity_/) !== null) {
        // keys the card supplied itself are not the user's to be warned about
        if (this._impliedKeys.has(entity)) return;
        if (this.hass.states[this._config[entity]] === undefined) {
          this._error.push(`'${entity}=${this._config[entity]}' not found`);
        }
      }
    });
    // tjl - build warning - says "days" never used, so for now comment it out

    //tjl add a few more configs to check if they are weather entities.
    for (const entityName of ['entity_forecast_icon_1', 'entity_summary_1', 'entity_forecast_min_1', 'entity_forecast_max_1', 
      'entity_pop_1', 'entity_pos_1', 'entity_extended_1']) {
      if (this._impliedKeys.has(entityName)) continue;
      if (this._config[entityName] !== undefined) {
        // tjl - build warning - says "entity" never used, so for now comment it out
      //const entity = this.hass.states[this._config[entityName]];

        // check if we have a weather domain as the entity
        if (this._config[entityName].match('^weather.')) {
          // we are dealing with the weather domain

          //tjl using new forecast subscribe method.
          //  If any of the entityName items are weather entities, then user needs to configure a weather_entity 
          //    and the entityName item must be the same as weather_entity configuration.
          if ( this.hass.states[this._config.weather_entity] === undefined ) {
            this._error.push(`'weather_entity needs to be defined (not found).`);
            break;
          } else if ( this._config[entityName] !== this._config.weather_entity ) {
            this._error.push(`'${entityName} needs to be the same as weather_entity.`);
            break;
          }
          const forecast = this.forecast1;
          if (forecast !== undefined ) {

            // check that attributes exist for the first day
            const forecastDate = new Date();
            forecastDate.setDate(forecastDate.getDate() + 1);
            switch (entityName) {
              //tjl use new forecast subscribe method below
              case 'entity_forecast_icon_1':
                if (!this._forecastHasProp(forecast, forecastDate, 'condition')) {
              //if (this._getForecastPropFromWeather(entity.attributes.forecast, forecastDate, 'condition') === undefined) {}
                  this._error.push(`'${entityName} attribute forecast[1].condition not found`);
                }
                break
              case 'entity_forecast_min_1':
                if (!this._forecastHasProp(forecast, forecastDate, 'templow')) {
              //if (this._getForecastPropFromWeather(entity.attributes.forecast, forecastDate, 'templow') === undefined) {}
                  this._error.push(`'${entityName} attribute forecast[1].templow not found`);
                }
                break
              case 'entity_forecast_max_1':
                if (!this._forecastHasProp(forecast, forecastDate, 'temperature')) {
              //if (this._getForecastPropFromWeather(entity.attributes.forecast, forecastDate, 'temperature') === undefined) {}
                  this._error.push(`'${entityName} attribute forecast[1].temperature not found`);
                }
                break;
              case 'entity_pop_1':
                if (!this._forecastHasProp(forecast, forecastDate, 'precipitation_probability')) {
              //if (this._getForecastPropFromWeather(entity.attributes.forecast, forecastDate, 'precipitation_probability') === undefined) {}
                  this._error.push(`'${entityName} attribute forecast[1].precipitation_probability not found`);
                }
                break;
              case 'entity_pos_1':
                if (!this._forecastHasProp(forecast, forecastDate, 'precipitation')) {
              //if (this._getForecastPropFromWeather(entity.attributes.forecast, forecastDate, 'precipitation') === undefined) {}
                  this._error.push(`'${entityName} attribute forecast[1].precipitation not found`);
                }
                break;
            }  
          }
        } else {
          // we are dealing with the sensor domain
          // check there is a number in the name (needed for day-increment pattern)
          // Note: we intentionally do NOT check if entity+1 exists — this causes
          // false positives for sensors with multi-digit numbers (e.g. ivarna103_*)
          // or when some forecast day sensors are deliberately disabled.
          const start = this._config[entityName].match(/(\d+)(?!.*\d)/g);
          if (!start) {
            this._error.push(`'${entityName}=${this._config[entityName]}' value needs to have a number`);
          }
        }
      }
    }
      //tjl add warning if new method for getting forecast is used and forecast_type not 'daily'
      if (this._config.weather_entity !== undefined ) {
        if ( this._config.forecast_type !== undefined ) {
          if ( !['daily','hourly','twice_daily'].includes(this._config.forecast_type)) {
            this._error.push(`'forecast_type must be daily or twice_daily`);
          }
        } else {  
            this._error.push(`'forecast_type needs to be configured.`);
        }
      }
    return this._error.length !== 0;
  }



  // The state (or the attribute) of the update time entity as a date and time, or null. The card reads it itself and does not hand it to
  // new Date(string), which is up to the browser: a bare number is a date there (1 is the first of January 2001: #36), V8 reads
  // 05.10.2026 10:00 month first (the 10th of May) and 2026-02-31 as the 3rd of March. The forms read are ISO 8601 (a T or a space,
  // seconds, fractions and an offset optional; a date alone is midnight UTC, as ISO has it), the European DD.MM.YYYY HH:MM[:SS],
  // YYYY/MM/DD HH:MM[:SS], and what Date.toString() writes. Without an offset the time is the browser's local time. Anything else, and any
  // date or time that cannot be, is null.
  private static _parseUpdateTime(value: unknown): Date | null {
    if (typeof value !== 'string') return null;
    const text = value.trim();
    const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
    let y: number, mo: number, d: number, h = 0, mi = 0, sec = 0, ms = 0;
    let offsetMin: number | null = null;
    let m: RegExpMatchArray | null;
    const time = '(\\d{2}):(\\d{2})(?::(\\d{2})(?:[.,](\\d+))?)?';
    if ((m = text.match(new RegExp(`^(\\d{4})-(\\d{2})-(\\d{2})(?:[T ]${time}\\s?(Z|[+-]\\d{2}(?::?\\d{2})?)?)?$`, 'i')))) {
      [y, mo, d] = [+m[1], +m[2], +m[3]];
      if (m[4] === undefined) offsetMin = 0;   // a date alone: midnight UTC
      else {
        [h, mi, sec] = [+m[4], +m[5], m[6] === undefined ? 0 : +m[6]];
        ms = m[7] === undefined ? 0 : Math.floor(Number(`0.${m[7]}`) * 1000);
        if (m[8] !== undefined) {
          if (/^z$/i.test(m[8])) offsetMin = 0;
          else {
            const o = m[8].match(/^([+-])(\d{2}):?(\d{2})?$/);
            if (!o) return null;
            const oh = +o[2], om = o[3] === undefined ? 0 : +o[3];
            if (oh > 14 || om > 59) return null;
            offsetMin = (o[1] === '-' ? -1 : 1) * (oh * 60 + om);
          }
        }
      }
    } else if ((m = text.match(new RegExp(`^(\\d{1,2})\\.(\\d{1,2})\\.(\\d{4}),?\\s+${time}$`)))) {
      [d, mo, y, h, mi] = [+m[1], +m[2], +m[3], +m[4], +m[5]];
      sec = m[6] === undefined ? 0 : +m[6];
    } else if ((m = text.match(new RegExp(`^(\\d{4})/(\\d{1,2})/(\\d{1,2})\\s+${time}$`)))) {
      [y, mo, d, h, mi] = [+m[1], +m[2], +m[3], +m[4], +m[5]];
      sec = m[6] === undefined ? 0 : +m[6];
    } else if ((m = text.match(/^(?:mon|tue|wed|thu|fri|sat|sun) ([a-z]{3}) (\d{1,2}) (\d{4}) (\d{2}):(\d{2}):(\d{2}) GMT([+-])(\d{2})(\d{2})(?: \(.*\))?$/i))) {
      mo = MONTHS.indexOf(m[1].toLowerCase()) + 1;
      if (mo === 0) return null;
      [d, y, h, mi, sec] = [+m[2], +m[3], +m[4], +m[5], +m[6]];
      offsetMin = (m[7] === '-' ? -1 : 1) * (+m[8] * 60 + +m[9]);
    } else return null;
    const daysInMonth = mo >= 1 && mo <= 12 ? new Date(Date.UTC(y, mo, 0)).getUTCDate() : 0;
    if (d < 1 || d > daysInMonth || h > 23 || mi > 59 || sec > 59) return null;
    const t = offsetMin === null
      ? new Date(y, mo - 1, d, h, mi, sec, ms).getTime()
      : Date.UTC(y, mo - 1, d, h, mi, sec, ms) - offsetMin * 60000;
    return isNaN(t) ? null : new Date(t);
  }

  private _renderUpdateTime(): TemplateResult {
    const entity = this._config.entity_update_time ? this.hass.states[this._config.entity_update_time] : undefined;
    if (entity && entity.state !== undefined) {
      let raw: unknown = entity.state;
      if (this._config.update_time_use_attr === true) {
        raw = this._config.update_time_name_attr !== undefined
          ? this._config.update_time_name_attr.toLowerCase().split(".").reduce((retval: any, value: string) => retval !== undefined ? retval[value] : undefined, entity.attributes)
          : undefined;
      }
      const d = PlatinumWeatherCard._parseUpdateTime(raw);
      if (d) {
        switch (this.timeFormat) {
          case '12hour':
            return html`${d.toLocaleString(this.locale || navigator.language, { hour: 'numeric', minute: '2-digit', hour12: true }).replace(" ", "") + ", " + this._formatDate(d)}`;
          case '24hour':
            return html`${d.toLocaleString(this.locale || navigator.language, { hour: '2-digit', minute: '2-digit', hour12: false }) + ", " + this._formatDate(d)}`;
          case 'system':
            return html`${d.toLocaleTimeString(this.locale || navigator.language, { timeStyle: 'short' } as Intl.DateTimeFormatOptions).replace(" ", "") + ", " + this._formatDate(d)}`;
        }
      }
    }
    return html`---`;
  }

  // The Meteocons packs draw their icons in a 64 by 64 frame, and the drawing of the usual ones (a cloud, rain, snow, wind) lies between 17 and 47 of it, so that a quarter of the frame is empty above
  // and as much below: beside the temperature the icon looked small and low (#37). Their big icon has classes of its own, `meteocons` and the pack's, which enlarge it and move it up (see the styles).
  private get _bigIconClass(): string {
    const pack = this._config?.icon_pack ?? '';
    if (pack === 'meteocons-fill') return 'big-icon meteocons meteocons-fill';
    if (pack === 'meteocons-line') return 'big-icon meteocons meteocons-line';
    return pack.startsWith('meteocons') ? 'big-icon meteocons' : 'big-icon';
  }

  private _renderCompleteOverviewSection(): TemplateResult {
    if (this._config?.show_section_overview === false) return html``;

    const weatherIcon = this._weatherIcon(this.forecastIcon);
    const url = { href: this._getIconUrl(weatherIcon) };
    const hoverText = weatherIcon !== 'unknown' ? '' : `Unknown condition\n${this.forecastIcon}`;
    const unknownDiv = weatherIcon !== 'unknown' ? html`` : html`<div class="unknown-forecast">${this.forecastIcon}</div>`;
    const biggerIcon = html`<div class="${this._bigIconClass}"><img src="${this._iconSrc(url.href)}" data-icon="${url.href}" width="100%" height="100%" title="${hoverText}"></div>`;

    const currentTemp = html`
      <div class="current-temp${this._overviewTapEntity('temperature') ? ' overview-tappable' : ''}"
           @click=${this._overviewClick} data-overview="temperature">
        <div class="temp" id="current-temp-text">${this.currentTemperature}</div>
        <div class="unit-temp-big">${this.getUOM('temperature')}</div>
      </div>
    `;

    const apparent = this.currentApparentTemperature;
    const apparentTemp = apparent != '' ? html`
      <div class="apparent-temp${this._overviewTapEntity('apparent') ? ' overview-tappable' : ''}"
           @click=${this._overviewClick} data-overview="apparent">
        <div class="apparent">${this.localeTextFeelsLike}&nbsp;${apparent}</div>
        <div class="unit-temp-small"> ${this.getUOM('temperature')}</div>
      </div>
      ${this.comfortFromDewPoint ? html`<div class="comfort-row"><div class="comfort">${this.comfortFromDewPoint}</div></div>` : html``}
    ` : html``;

    const separator = this._config.option_show_overview_separator === true ? html`<hr class=line>` : ``;

  //tjl use the new formatEntityState method for formatting an entity's presentation state (sunny to Sunny).
    this._forecastSplit = null;
    const localForecast = this.sagerForecastText ?? this.localForecastText;
    const split = localForecast !== null ? this._forecastSplit as { main: string; details: string } | null : null;
    const forecastText = localForecast !== null ?
      html`<div class="forecast-text">${split ? split.main : localForecast}${split?.details ? html`<div class="forecast-details">${split.details}</div>` : ''}</div>` :
      (this._config.entity_summary) && (this.hass.states[this._config.entity_summary]) ?
      html`<div class="forecast-text">${this.hassExtended.formatEntityState(this.hass.states[this._config.entity_summary])}</div>` ?? html`<div class="forecast-text">---</div>` : html``;
    //html`<div class="forecast-text">${entityComputeStateDisplay(this.hass.localize, this.hass.states[this._config.entity_summary], getLocale(this.hass))}</div>` ?? html`<div class="forecast-text">---</div>` : html``;

    return html`
      <div class="overview-section section${this._fxHost('overview')}">${this._fxLayer('overview')}
        ${this._config.text_card_title ? html`<div class="card-header">${this._config.text_card_title}</div>` : html``}
        ${this._config.text_card_title_2 ? html`<div class="card-header">${this._config.text_card_title_2}</div>` : html``}
        ${this._config.entity_update_time ? html`<div class="updated">${this._config.text_update_time_prefix ? this._config.text_update_time_prefix + ' ' : ''}${this._renderUpdateTime()}</div>` : html``}
        <div class="overview-top">
          <div class="top-left">${biggerIcon}${unknownDiv}</div>
          <div class="currentTemps">${currentTemp}${apparentTemp}</div>
        </div>
        ${forecastText}
        ${separator}
      </div>
    `;
  }

  private _renderObservationsOverviewSection(): TemplateResult {
    if (this._config?.show_section_overview === false) return html``;

    const stack = (this._cardWidth >= 344) ? ' stacked' : '';

    const currentTemp = html`
      <div class="current-temp${this._overviewTapEntity('temperature') ? ' overview-tappable' : ''}"
           @click=${this._overviewClick} data-overview="temperature">
        <div class="temp" id="current-temp-text">${this.currentTemperature}</div>
        <div class="unit-temp-big">${this.getUOM('temperature')}</div>
      </div>
    `;

    const apparent = this.currentApparentTemperature;
    const apparentTemp = apparent != '' ? html`
      <div class="apparent-temp${this._overviewTapEntity('apparent') ? ' overview-tappable' : ''}"
           @click=${this._overviewClick} data-overview="apparent">
        <div class="apparent">${this.localeTextFeelsLike}&nbsp;${apparent}</div>
        <div class="unit-temp-small"> ${this.getUOM('temperature')}</div>
      </div>
      ${this.comfortFromDewPoint ? html`<div class="comfort-row"><div class="comfort">${this.comfortFromDewPoint}</div></div>` : html``}
    ` : html``;

    const separator = this._config.option_show_overview_separator === true ? html`<hr class=line>` : ``;

    return html`
      <!-- one layer of effects, behind the temperatures: on the title too, it was a second layer, and the host's position:relative undid stacked -->
      <div class="overview-section section${stack}">
        ${this._config.text_card_title ? html`<div class="card-header">${this._config.text_card_title}</div>` : html``}
        ${this._config.text_card_title_2 ? html`<div class="card-header">${this._config.text_card_title_2}</div>` : html``}
        ${this._config.entity_update_time ? html`<div class="updated">${this._config.text_update_time_prefix ? this._config.text_update_time_prefix + ' ' : ''}${this._renderUpdateTime()}</div>` : html``}
      </div>
      <div class="overview-section section${this._fxHost('overview')}">${this._fxLayer('overview')}
        <div class="overview-top">
          <div class="top-left-obs"></div>
          <div class="currentTemps">${currentTemp}${apparentTemp}</div>
        </div>
        ${separator}
      </div>
    `;
  }

  private _renderTitleOnlyOverviewSection(): TemplateResult {
    if (this._config?.show_section_overview === false) return html``;

    const separator = this._config.option_show_overview_separator === true ? html`<hr class=line>` : ``;

    return html`
      <div class="overview-section section">
        ${this._config.text_card_title ? html`<div class="card-header">${this._config.text_card_title}</div>` : html``}
        ${this._config.text_card_title_2 ? html`<div class="card-header">${this._config.text_card_title_2}</div>` : html``}
        ${this._config.entity_update_time ? html`<div class="updated">${this._config.text_update_time_prefix ? this._config.text_update_time_prefix + ' ' : ''}${this._renderUpdateTime()}</div>` : html``}
        ${separator}
      </div>
    `;
  }
  private _renderForecastOverviewSection(): TemplateResult {
    if (this._config?.show_section_overview === false) return html``;

    const weatherIcon = this._weatherIcon(this.forecastIcon);
    const url = { href: this._getIconUrl(weatherIcon) };
    const hoverText = weatherIcon !== 'unknown' ? '' : `Unknown condition\n${this.forecastIcon}`;
    const unknownDiv = weatherIcon !== 'unknown' ? html`` : html`<div class="unknown-forecast">${this.forecastIcon}</div>`;
    const biggerIcon = html`<div class="${this._bigIconClass}"><img src="${this._iconSrc(url.href)}" data-icon="${url.href}" width="100%" height="100%" title="${hoverText}"></div>`;

    const separator = this._config.option_show_overview_separator === true ? html`<hr class=line>` : ``;


  //tjl use the new formatEntityState method for formatting an entity's presentation state (sunny to Sunny).
    this._forecastSplit = null;
    const localForecast = this.sagerForecastText ?? this.localForecastText;
    const split = localForecast !== null ? this._forecastSplit as { main: string; details: string } | null : null;
    const forecastText = localForecast !== null ?
      html`<div class="forecast-text-right">${split ? split.main : localForecast}${split?.details ? html`<div class="forecast-details">${split.details}</div>` : ''}</div>` :
      (this._config.entity_summary) && (this.hass.states[this._config.entity_summary]) ?
      html`<div class="forecast-text-right">${this.hassExtended.formatEntityState(this.hass.states[this._config.entity_summary])}</div>` ?? html`<div class="forecast-text-right">---</div>` : html``;

  //  html`<div class="forecast-text-right">${entityComputeStateDisplay(this.hass.localize, this.hass.states[this._config.entity_summary], getLocale(this.hass))}</div>` ?? html`<div class="forecast-text-right">---</div>` : html``;

    return html`
      <div class="overview-section section${this._fxHost('overview')}">${this._fxLayer('overview')}
        ${this._config.text_card_title ? html`<div class="card-header">${this._config.text_card_title}</div>` : html``}
        ${this._config.text_card_title_2 ? html`<div class="card-header">${this._config.text_card_title_2}</div>` : html``}
        ${this._config.entity_update_time ? html`<div class="updated">${this._config.text_update_time_prefix ? this._config.text_update_time_prefix + ' ' : ''}${this._renderUpdateTime()}</div>` : html``}
        <div class="overview-top">
          <div class="top-left">${biggerIcon}${unknownDiv}</div>
          ${forecastText}
        </div>
        ${separator}
      </div>
    `;
  }

  private _getCardSizeOverviewSection(): number {
    var sectionHeight = 0;
    if (this._config.show_section_overview !== false) {
      if (this._config.overview_layout === 'observations') {
        return 76;
      } else {
        sectionHeight = 16;
        sectionHeight += this._config.text_card_title !== undefined ? 20 : 0;
        sectionHeight += this._config.text_card_title_2 !== undefined ? 20 : 0;
        sectionHeight += this._config.entity_update_time !== undefined ? 20 : 0;
      }
      if (this._config.overview_layout !== 'title only') {
        sectionHeight += (this._config.overview_layout !== 'forecast') && ((this._config.entity_summary !== undefined) || (this._config.option_local_forecast === true)) ? 145 : 120;
      }
    }
    return sectionHeight;
  }

  private _renderOverviewSection(): TemplateResult {
    if (this._config?.show_section_overview === false) return html``;

    const layout = this._config.overview_layout || 'complete';
    switch (layout) {
      case 'observations':
        return this._renderObservationsOverviewSection();
      case 'forecast':
        return this._renderForecastOverviewSection();
      case 'title only':
        return this._renderTitleOnlyOverviewSection();
      case 'complete':
      default:
        return this._renderCompleteOverviewSection();
    }
  }

  private _getCardSizeExtendedSection(): number {
    var sectionHeight = 0;
    if (this._config.show_section_extended !== false) {
      // Add the basic margins
      sectionHeight += 16;
      // this is a guess. assume 2 lines of text and add an extra 1 if uv or fire danger is added
      sectionHeight += this._config.entity_extended ? 40 : 0;
      sectionHeight += (this._config.entity_todays_uv_forecast !== undefined) || (this._config.entity_todays_fire_danger !== undefined) ? 20 : 0;
    }
    return sectionHeight;
  }

  // MeteoAlarm and compatible integrations expose the hazard as two numbered
  // strings: awareness_type "5; high-temperature" and awareness_level
  // "2; yellow; Moderate". The numbers are the stable part of the EUMETNET CAP
  // profile, so the card keys off those and renders its own translated wording
  // rather than the provider's English text.
  // A storm close enough to reach you is a warning in the same sense a
  // MeteoAlarm row is, so it belongs in the same section rather than in a slot
  // that would sit empty almost always. The severity comes from the distance,
  // which is the only thing a strike detector can tell you about urgency.
  // How far away the storm is, or null: no sensor, no reading, or beyond the range. The bar and the weather behind the card both ask
  // here, so they speak of the same storm. The distance is in the unit of its entity (#38), and in kilometres for what is reckoned in
  // them: the colours of the bar and the flashes of the effects. The range stays in the unit of the entity, as it has always been
  // compared, so a value someone set keeps meaning what it meant; left unset, it is 50 km in that unit (option_lightning_max_distance).
  private _lightningDistance(): { distance: number; km: number; unit: string } | null {
    const distEntity = this._config?.entity_lightning_distance;
    if (!distEntity) return null;
    const distState = this.hass?.states?.[distEntity];
    if (!distState || distState.state === 'unknown' || distState.state === 'unavailable') return null;
    const distance = Number(distState.state);
    if (!isFinite(distance)) return null;
    const unit = distState.attributes?.unit_of_measurement ?? 'km';
    const perUnit = kmPer(unit);
    const threshold = Number(this._config.option_lightning_max_distance);
    const limit = isFinite(threshold) && threshold > 0 ? threshold : 50 / perUnit;
    return distance > limit ? null : { distance, km: distance * perUnit, unit };
  }

  // soft (the default) or classic: a word it does not know is the default
  private get _warningStyle(): 'soft' | 'classic' {
    return this._config?.option_warning_style === 'classic' ? 'classic' : 'soft';
  }

  private _renderLightningWarning(): TemplateResult {
    const storm = this._lightningDistance();
    if (storm === null) return html``;
    const { distance, km, unit } = storm;

    // Red within fifteen kilometres — near enough that the next strike could be
    // overhead; amber to thirty; yellow beyond.
    const levelNum: '2' | '3' | '4' = km <= 15 ? '4' : km <= 30 ? '3' : '2';
    const colour = ({ '2': '#ffc107', '3': '#ff9800', '4': '#f44336' })[levelNum];
    const tintRgb = ({ '2': '255, 193, 7', '3': '255, 152, 0', '4': '244, 67, 54' })[levelNum];
    const tintAlpha = ({ '2': '0.16', '3': '0.24', '4': '0.34' })[levelNum];
    const levelClass = levelNum === '4' ? 'warning-row level-red'
      : levelNum === '3' ? 'warning-row level-orange' : 'warning-row';

    let direction = '';
    const bearingEntity = this._config.entity_lightning_azimuth;
    const bearingState = bearingEntity ? this.hass.states[bearingEntity] : undefined;
    const bearing = bearingState ? Number(bearingState.state) : NaN;
    if (isFinite(bearing)) {
      const points = tWindDirections(this.locale);
      direction = ` ${points[Math.round(((bearing % 360) + 360) % 360 / 22.5) % 16]}`;
    }
    const headline = `${tWarning(this.locale, 'type_3')} ${Math.round(distance)} ${unit}${direction}`;

    if (this._warningStyle === 'classic') {
      return html`
        <div class="${levelClass}" style="border-left-color: ${colour}; background: rgba(${tintRgb}, ${tintAlpha});">
          <ha-icon class="warning-icon" style="color: ${colour};" icon="mdi:flash"></ha-icon>
          <div class="warning-text">${headline}</div>
        </div>
      `;
    }
    // Soft: quiet while the storm is far, louder as it comes. Beyond thirty kilometres there is nothing
    // to do about it, and it takes a small pill and not a line of the card; from thirty in it is a
    // bar, from fifteen in a bolder one. The colour is in the stylesheet, from --sev.
    if (levelNum === '2') {
      return html`
        <div class="warning-pill" style="--sev: ${colour};" role="status" aria-label="${headline}" title="${headline}">
          <ha-icon class="warning-icon" icon="mdi:flash"></ha-icon>
          <span>${Math.round(distance)} ${unit}${direction}</span>
        </div>
      `;
    }
    return html`
      <div class="${levelClass} soft" style="--sev: ${colour};">
        <ha-icon class="warning-icon" icon="mdi:flash"></ha-icon>
        <div class="warning-text">${headline}</div>
      </div>
    `;
  }

  private _renderWarningsSection(): TemplateResult {
    if (this._config?.show_section_warnings === false) return html``;
    const lightning = this._renderLightningWarning();
    const air = this._renderAirWarning();
    const provider = this._renderProviderWarning();
    return html`${lightning}${air}${provider}`;
  }

  private _renderProviderWarning(): TemplateResult {
    const entity = this._config.entity_warning;
    if (!entity) return html``;
    const stateObj = this.hass.states[entity];
    if (!stateObj || stateObj.state !== 'on') return html``;

    const a = stateObj.attributes;
    const typeNum = String(a.awareness_type ?? '').split(';')[0].trim();
    const levelParts = String(a.awareness_level ?? '').split(';').map((s: string) => s.trim());
    const levelNum = levelParts[0];
    // Visual weight follows severity: a yellow heat warning in August is routine and
    // should not shout every day, while a red warning must be impossible to miss.
    const colour = ({ '2': '#ffc107', '3': '#ff9800', '4': '#f44336' })[levelNum] ?? 'var(--warning-color, #ffc107)';
    const tintRgb = ({ '2': '255, 193, 7', '3': '255, 152, 0', '4': '244, 67, 54' })[levelNum] ?? '255, 193, 7';
    const tintAlpha = ({ '2': '0.16', '3': '0.24', '4': '0.34' })[levelNum] ?? '0.16';
    const levelClass = levelNum === '4' ? 'warning-row level-red'
      : levelNum === '3' ? 'warning-row level-orange' : 'warning-row';
    const icon = WARNING_ICONS[typeNum] ?? 'mdi:alert';

    // Fall back to the provider's own wording when the type is unknown to us
    const typeName = tWarning(this.locale, `type_${typeNum}`);
    const hazard = typeName || String(a.event ?? a.headline ?? stateObj.state);
    const level = tWarning(this.locale, `level_${levelNum}`) || levelParts[1] || '';

    // A service can put two hazards in one warning ("Heavy precipitation and strong wind!", of type rain): the type has one, the title names more. The ones that the
    // type does not already say follow it, with their own icons, at most two; a title in a language that is not known names nothing (see warning_hazards.ts).
    const extras = typeName
      ? hazardsNamedIn(`${a.event ?? ''} ${a.headline ?? ''}`).filter((t) => !typeCovers(Number(typeNum), t)).slice(0, 2)
      : [];
    // How the language writes them after the level (warning.join, warning.lower_after_level): English "Orange warning: Rain + Wind",
    // Bulgarian "Оранжев код: значителни валежи и силен вятър". Only our own names take a small letter: a provider's text is left as it came.
    const join = tWarning(this.locale, 'join') || ' + ';
    const lower = !!level && tWarning(this.locale, 'lower_after_level') === 'yes';
    const names = [{ text: hazard, ours: !!typeName }, ...extras.map((t) => ({ text: tWarning(this.locale, `type_${t}`), ours: true }))]
      .map((n) => (lower && n.ours ? n.text.charAt(0).toLocaleLowerCase(this.locale) + n.text.slice(1) : n.text));
    const hazards = join.trim() === '+' || names.length < 2
      ? names.join(join)
      : `${names.slice(0, -1).join(', ')}${join}${names[names.length - 1]}`;
    const headline = level ? `${level}: ${hazards}` : hazards;
    // with two hazards the text does not fit beside the time of the end on a phone: the row says so, and its text takes a second line instead of being cut
    const multi = extras.length > 0 ? ' multi' : '';

    let expiry = '';
    if (this._config.option_warning_show_expiry !== false && a.expires) {
      const d = new Date(a.expires);
      if (!isNaN(d.getTime())) {
        expiry = `${tWarning(this.locale, 'until')} ${d.toLocaleString(this.locale, {
          weekday: 'short', hour: '2-digit', minute: '2-digit',
        } as Intl.DateTimeFormatOptions)}`;
      }
    }

    if (this._warningStyle === 'soft') {
      return html`
        <div class="${levelClass}${multi} soft" style="--sev: ${colour};" title="${String(a.description ?? a.instruction ?? '')}">
          <ha-icon class="warning-icon" icon="${icon}"></ha-icon>
          ${extras.map((t) => html`<ha-icon class="warning-icon" icon="${WARNING_ICONS[String(t)] ?? 'mdi:alert'}"></ha-icon>`)}
          <div class="warning-text">${headline}</div>
          ${expiry ? html`<div class="warning-expiry">${expiry}</div>` : html``}
        </div>
      `;
    }
    return html`
      <div class="${levelClass}${multi}" style="border-left-color: ${colour}; background: rgba(${tintRgb}, ${tintAlpha});"
           title="${String(a.description ?? a.instruction ?? '')}">
        <ha-icon class="warning-icon" style="color: ${colour};" icon="${icon}"></ha-icon>
        ${extras.map((t) => html`<ha-icon class="warning-icon" style="color: ${colour};" icon="${WARNING_ICONS[String(t)] ?? 'mdi:alert'}"></ha-icon>`)}
        <div class="warning-text">${headline}</div>
        ${expiry ? html`<div class="warning-expiry">${expiry}</div>` : html``}
      </div>
    `;
  }

  private _renderExtendedSection(): TemplateResult {
    if ((this._config?.show_section_extended === false) || (this._config.entity_extended === undefined) && (this._config.entity_todays_uv_forecast === undefined) && (this._config.entity_todays_fire_danger === undefined)) return html``;

    const extendedEntity = this._config.entity_extended || '';
    var extended: TemplateResult[] = [];
    if (this.hass.states[extendedEntity] !== undefined) {

      //tjl Feature add for entity_extended.  Add support for weather entity.
      //  Weather entity whose forecast attribute for today is defined by extended_name_attr.
      //    Example: extended_name_attr is "detailed_description"
      //    this is forecast[0].detailed_description or forecast[0]["detailed_description"]
      //  otherwise continue using any other non-weather entity
      if (this._config.entity_extended?.match('^weather.')) {
        const forecast = this.forecast1;
        if (forecast !== undefined ) {
          var attrib: string | undefined;
          attrib = undefined;
          if (this._config.extended_use_attr === true) {
            if (this._config.extended_name_attr !== undefined) {
              attrib = forecast[0][this._config.extended_name_attr];
            }
          }  else {
            attrib = "extended_use_attr: - must be set to true when entity_extended is set to a weather entity";
          }
          if (attrib !== undefined) extended.push(html`${attrib}`);
        }
      } else {
        if (this._config.extended_use_attr === true) {
          if (this._config.extended_name_attr !== undefined) {
            const attribute = this._config.extended_name_attr.toLowerCase().split(".").reduce((retval, value) => retval !== undefined ? retval[value] : undefined, this.hass.states[extendedEntity].attributes);
            if (attribute !== undefined) extended.push(html`${attribute}`);
          }
        } else {
          if (this.hass.states[extendedEntity] !== undefined) {
            const extState = this.hass.states[extendedEntity].state;
            if (extState !== 'unknown' && extState !== 'unavailable') extended.push(html`${extState}`);
          }
        }
      }
    }
    const uvEntity = this._config.entity_todays_uv_forecast;
    const uvState = uvEntity && this.hass.states[uvEntity] ? this.hass.states[uvEntity].state : undefined;
    if (uvState !== undefined && uvState !== 'unknown' && uvState !== 'unavailable') {
      extended.push(html`${uvState}`);
    }
    const fireEntity = this._config.entity_todays_fire_danger;
    const fireState = fireEntity && this.hass.states[fireEntity] ? this.hass.states[fireEntity].state : undefined;
    if (fireState !== undefined && fireState !== 'unknown' && fireState !== 'unavailable') {
      extended.push(html`${fireState}`);
    }

    // Several sources used to run together into one unbroken paragraph:
    // "...mild for October,Largely dry and sunny this afternoon". Separate them,
    // either onto their own lines or with a space, according to preference.
    const separate = this._config.option_extended_separator !== false;
    const parts = separate
      ? extended.flatMap((part, i) => (i === 0 ? [part] : [html`<br>`, part]))
      : extended.flatMap((part, i) => (i === 0 ? [part] : [html` `, part]));

    return html`
      <div class="extended-section section">
        <div class="f-extended">
          ${parts}
        </div>
      </div>
    `;
  }

  private _getCardSizeSlotsSection(): number {
    var sectionHeight = 0;
    if (this._config.show_section_slots !== false) {
      // Calculate the max number of slots in both left and right
      var slotsLeft = ['l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l7', 'l8'].filter((p) => this._slotCounted(p)).length;
      var slotsRight = ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8'].filter((p) => this._slotCounted(p)).length;
      sectionHeight += 16 + Math.max(slotsLeft, slotsRight) * 24;
    }
    return sectionHeight;
  }

  private _renderSlotsSection(): TemplateResult {
    if (this._config?.show_section_slots === false) return html``;

    var slot_section = (this._config.use_old_column_format === true) ? html`
      <div>
        <ul class="variations-ugly">
          <li>
            <ul class="slot-list" @click=${this._slotClick}>${this.slotL1}${this.slotL2}${this.slotL3}${this.slotL4}${this.slotL5}${this.slotL6}${this.slotL7}${this.slotL8}</ul>
          </li>
          <li>
            <ul class="slot-list" @click=${this._slotClick}>${this.slotR1}${this.slotR2}${this.slotR3}${this.slotR4}${this.slotR5}${this.slotR6}${this.slotR7}${this.slotR8}</ul>
          </li>
        </ul>
      </div>
    ` : html`
      <div>
        <ul class="variations">
          <li class="slot-list-item-1">
            <ul class="slot-list" @click=${this._slotClick}>
              ${this.slotL1}${this.slotL2}${this.slotL3}${this.slotL4}${this.slotL5}${this.slotL6}${this.slotL7}${this.slotL8}
            </ul>
          </li>
          <li>
            <ul class="slot-list" @click=${this._slotClick}>
              ${this.slotR1}${this.slotR2}${this.slotR3}${this.slotR4}${this.slotR5}${this.slotR6}${this.slotR7}${this.slotR8}
            </ul>
          </li>
        </ul>
      </div>
    `;

    return html`
      <div class="slot-section section">${slot_section}</div>
    `;
  }

  private _renderHorizontalDailyForecastSection(): TemplateResult {
    const htmlDays: TemplateResult[] = [];
    const days = this._config.daily_forecast_days || 5;

    for (var i = 0; i < days; i++) {
      const forecastDate = new Date();
      forecastDate.setDate(forecastDate.getDate() + i + (this._config.option_show_current_day ? 0 : 1));
      var htmlIcon: TemplateResult;
      var maxTemp: string | undefined;
      var minTemp: string | undefined;


      if (this._config.entity_forecast_icon_1?.match('^weather.')) {
        // using a weather domain entity
        const iconEntity = this._config.entity_forecast_icon_1;

        //tjl using new forecast subscribe method
        var condition: string | undefined;
        if (this.forecast1 !== undefined ) {
          condition = this._getForecastPropFromWeather(this.forecast1, forecastDate, 'condition');
        }
      //const condition = this._getForecastPropFromWeather(this.hass.states[iconEntity].attributes.forecast, forecastDate, 'condition');
        if (condition === undefined) {
          break;
        }

        const url = { href: this._getIconUrl(iconEntity && condition ? this._weatherIcon(condition) : 'unknown', true) };
        htmlIcon = html`<li class="f-slot-horiz-icon"><i class="icon" data-icon="${url.href}" style="background: none, url(&quot;${this._iconSrc(url.href)}&quot;) no-repeat; background-size: contain;"></i></li>`;
      } else {
        // using sensor domain entities
        var start = this._config.entity_forecast_icon_1 ? this._config.entity_forecast_icon_1.match(/(\d+)(?!.*\d)/g) : false;
        const iconEntity = this._config.entity_forecast_icon_1 ? this._config.entity_forecast_icon_1.replace(/(\d+)(?!.*\d)/g, String(Number(start) + i)) : undefined;
        if ((iconEntity === undefined) || (this.hass.states[iconEntity] === undefined)) { // if there is no data then cut the forecast short
          break;
        }
        const url = { href: this._getIconUrl(iconEntity && this.hass.states[iconEntity] ? this._weatherIcon(this.hass.states[iconEntity].state) : 'unknown', true) };
        htmlIcon = html`<i class="icon" data-icon="${url.href}" style="background: none, url(&quot;${this._iconSrc(url.href)}&quot;) no-repeat; background-size: contain;"></i>`;
      }
      if (this._config.entity_forecast_max_1?.match('^weather.')) {

       //tjl using new forecast subscribe method
        if (this.forecast1 !== undefined ) {
          maxTemp = this._getForecastPropFromWeather(this.forecast1, forecastDate, 'temperature');
        }
      //maxTemp = this._getForecastPropFromWeather(this.hass.states[this._config.entity_forecast_max_1].attributes.forecast, forecastDate, 'temperature');
      } else {
        start = this._config.entity_forecast_max_1 ? this._config.entity_forecast_max_1.match(/(\d+)(?!.*\d)/g) : false;
        maxTemp = start && this._config.entity_forecast_max_1 ? this.hass.states[this._config.entity_forecast_max_1.replace(/(\d+)(?!.*\d)/g, String(Number(start) + i))].state : undefined;
      }
      if (this._config.entity_forecast_min_1?.match('^weather.')) {

       //tjl using new forecast subscribe method
        if (this.forecast1 !== undefined ) {
          minTemp = this._getForecastPropFromWeather(this.forecast1, forecastDate, 'templow');
        }
      //minTemp = this._getForecastPropFromWeather(this.hass.states[this._config.entity_forecast_min_1].attributes.forecast, forecastDate, 'templow');
      } else {
        start = this._config.entity_forecast_min_1 ? this._config.entity_forecast_min_1.match(/(\d+)(?!.*\d)/g) : false;
        minTemp = start && this._config.entity_forecast_min_1 ? this.hass.states[this._config.entity_forecast_min_1.replace(/(\d+)(?!.*\d)/g, String(Number(start) + i))].state : undefined;
      }
      const tempUnit = html`<div class="unit-temp-small">${this.getUOM("temperature")}</div>`;
      const minMax = this._config.old_daily_format === true
        ?
        html`
          <li class="f-slot-horiz-text">
            <span>
              <div class="slot-text highTemp">${maxTemp ? Number(maxTemp).toLocaleString(this.locale, { minimumFractionDigits: this._config.option_forecast_decimals ? 1 : 0, maximumFractionDigits: this._config.option_forecast_decimals ? 1 : 0 }) : '---'}</div>
              ${tempUnit}
            </span>
          </li>
          <li class="f-slot-horiz-text">
            <span>
              <div class="slot-text lowTemp">${minTemp ? Number(minTemp).toLocaleString(this.locale, { minimumFractionDigits: this._config.option_forecast_decimals ? 1 : 0, maximumFractionDigits: this._config.option_forecast_decimals ? 1 : 0 }) : '---'}</div>
              ${tempUnit}
            </span>
          </li>`
        :
        this._config.tempformat === "highlow"
          ?
          html`
            <li class="f-slot-horiz-text">
              <span>
                <div class="slot-text highTemp">${maxTemp ? Number(maxTemp).toLocaleString(this.locale, { minimumFractionDigits: this._config.option_forecast_decimals ? 1 : 0, maximumFractionDigits: this._config.option_forecast_decimals ? 1 : 0 }) : "---"}</div>
                <div class="slot-text slash">/</div>
                <div class="slot-text lowTemp">${minTemp ? Number(minTemp).toLocaleString(this.locale, { minimumFractionDigits: this._config.option_forecast_decimals ? 1 : 0, maximumFractionDigits: this._config.option_forecast_decimals ? 1 : 0 }) : "---"}</div>
                ${tempUnit}
              </span>
            </li>`
          :
          html`
            <li class="f-slot-horiz-text">
              <span>
                <div class="slot-text lowTemp">${minTemp ? Number(minTemp).toLocaleString(this.locale, { minimumFractionDigits: this._config.option_forecast_decimals ? 1 : 0, maximumFractionDigits: this._config.option_forecast_decimals ? 1 : 0 }) : "---"}</div>
                <div class="slot-text slash">/</div>
                <div class="slot-text highTemp">${maxTemp ? Number(maxTemp).toLocaleString(this.locale, { minimumFractionDigits: this._config.option_forecast_decimals ? 1 : 0, maximumFractionDigits: this._config.option_forecast_decimals ? 1 : 0 }) : "---"}</div>
                ${tempUnit}
              </span>
            </li>
          `;

      var pop: TemplateResult;
      var pos: TemplateResult;
      var tooltip: TemplateResult;
      if (this._config.entity_pop_1?.match('^weather.')) {
        const popEntity = this._config.entity_pop_1;

        //tjl using new forecast subscribe method
        var popData: string | undefined;
        if (this.forecast1 !== undefined ) {
          popData = this._getForecastPropFromWeather(this.forecast1, forecastDate, 'precipitation_probability');
        }
      //const popData = this._getForecastPropFromWeather(this.hass.states[popEntity].attributes.forecast, forecastDate, 'precipitation_probability');
        pop = popEntity && this._config.option_show_forecast_pop !== false ? html`<li class="f-slot-horiz-text"><span><div class="slot-text pop">${this.hass.states[popEntity] ? percentOrDashes(popData) : "---"}</div><div class="unit">%</div></span></li>` : html``;
      } else {
        start = this._config.entity_pop_1 ? this._config.entity_pop_1.match(/(\d+)(?!.*\d)/g) : false;
        const popEntity = start && this._config.entity_pop_1 ? this._config.entity_pop_1.replace(/(\d+)(?!.*\d)/g, String(Number(start) + i)) : undefined;
        pop = start && this._config.option_show_forecast_pop !== false ? html`<li class="f-slot-horiz-text"><span><div class="slot-text pop">${popEntity && this.hass.states[popEntity] ? percentOrDashes(this.hass.states[popEntity].state) : "---"}</div><div class="unit">%</div></span></li>` : html``;
      }
      if (this._config.entity_pos_1?.match('^weather.')) {
        const posEntity = this._config.entity_pos_1;

        //tjl using new forecast subscribe method
        var posData: string | undefined;
        if (this.forecast1 !== undefined ) {
          posData = this._getForecastPropFromWeather(this.forecast1, forecastDate, 'precipitation');
        }
      //const posData = this._getForecastPropFromWeather(this.hass.states[posEntity].attributes.forecast, forecastDate, 'precipitation');
        pos = posEntity ? html`<li class="f-slot-horiz-text"><span><div class="pos">${this.hass.states[posEntity] && posData !== undefined ? this._localNumber(posData) : "---"}</div><div class="unit">${this._precipUnit(posEntity)}</div></span></li>` : html``;
      } else {
        start = this._config.entity_pos_1 ? this._config.entity_pos_1.match(/(\d+)(?!.*\d)/g) : false;
        const posEntity = start && this._config.entity_pos_1 ? this._config.entity_pos_1.replace(/(\d+)(?!.*\d)/g, String(Number(start) + i)) : undefined;
        pos = start ? html`<li class="f-slot-horiz-text"><span><div class="pos">${posEntity && this.hass.states[posEntity] ? this._localNumber(this.hass.states[posEntity].state) : "---"}</div><div class="unit">${this._precipUnit(posEntity)}</div></span></li>` : html``;
      }
      if (this._config.entity_summary_1?.match('^weather.')) {
        const tooltipEntity = this._config.entity_summary_1;

       //tjl using new forecast subscribe method
        var tooltipData: string | undefined;
        if (this.forecast1 !== undefined ) {
          tooltipData = this._getForecastPropFromWeather(this.forecast1, forecastDate, 'detailed_description') ?? this._getForecastPropFromWeather(this.forecast1, forecastDate, 'condition');
        }
      //const tooltipData = this._getForecastPropFromWeather(this.hass.states[tooltipEntity].attributes.forecast, forecastDate, 'detailed_description') ?? this._getForecastPropFromWeather(this.hass.states[tooltipEntity].attributes.forecast, forecastDate, 'condition');
          const _fi = (this._config.option_show_current_day ? 0 : 1) + i;
          const _fe = this.forecast1 && this.forecast1[_fi];
          const _cMapW: {[k:string]:number} = (this.constructor as typeof PlatinumWeatherCard).COMPASS_DEG;
          const _wbRawW = _fe?.wind_bearing;
          let _wbDegW: number | null = null;
          if (_wbRawW !== undefined && _wbRawW !== null) { const _nW = Number(_wbRawW); _wbDegW = !isNaN(_nW) ? _nW : (_cMapW[String(_wbRawW).toUpperCase().trim()] ?? null); }
          const _fdate = forecastDate ? forecastDate.toLocaleDateString(this.locale, { weekday: 'long', month: 'short', day: 'numeric' }) : '';
          const _cond = this.hass.states[tooltipEntity] && tooltipData !== undefined ? stringComputeStateDisplay(this.hass.localize, tooltipData) : '';
          const _wEntF = this._config.entity ? this.hass.states[this._config.entity] : null;
          const _rows = this._buildTooltipRows({ date: _fdate, condition: _cond, maxT: forecastNumber(_fe?.temperature) ?? null, minT: forecastNumber(_fe?.templow) ?? null, precip: forecastNumber(_fe?.precipitation) ?? null, windSpeed: forecastNumber(_fe?.wind_speed) !== undefined ? Math.round(forecastNumber(_fe?.wind_speed) as number) : null, windBearDeg: _wbDegW, uomPrecip: (_wEntF?.attributes?.precipitation_unit as string) || this.getUOM('precipitation'), uomWind: this._getWindUnit() });
          tooltip = html`<div class="fcasttooltipblock" id="fcast-summary-${i}" style="width:${days * 100}%;left:-${i * 100}%;">${unsafeHTML(_rows)}<span style="content:'';position:absolute;top:100%;left:${(100 / days / 2) + i * (100 / days)}%;margin-left:-7.5px;border-width:7.5px;border-style:solid;border-color:#FFA100 transparent transparent transparent;"></span></div>`;
      } else {
        start = this._config.entity_summary_1 ? this._config.entity_summary_1.match(/(\d+)(?!.*\d)/g) : false;
        const tooltipEntity = start && this._config.entity_summary_1 ? this._config.entity_summary_1.replace(/(\d+)(?!.*\d)/g, String(Number(start) + i)) : undefined;
          const _fi2b = (this._config.option_show_current_day ? 0 : 1) + i;
          const _fe2b = this.forecast1 && this.forecast1[_fi2b];
          const _cMap2b: {[k:string]:number} = (this.constructor as typeof PlatinumWeatherCard).COMPASS_DEG;
          const _wb2b = _fe2b?.wind_bearing;
          let _wbDeg2b: number | null = null;
          if (_wb2b !== undefined && _wb2b !== null) { const _n2b = Number(_wb2b); _wbDeg2b = !isNaN(_n2b) ? _n2b : (_cMap2b[String(_wb2b).toUpperCase().trim()] ?? null); }
          const _fdate2b = forecastDate ? forecastDate.toLocaleDateString(this.locale, { weekday: 'long', month: 'short', day: 'numeric' }) : '';
          const _cond2b = this._config.option_tooltips && tooltipEntity && this.hass.states[tooltipEntity]
            ? (this._config.summary_1_use_attr && this._config.summary_1_name_attr
                ? (this.hass.states[tooltipEntity].attributes[this._config.summary_1_name_attr] ?? '')
                : this.hass.states[tooltipEntity].state)
            : '';
          const _wEntF2 = this._config.entity ? this.hass.states[this._config.entity] : null;
          const _rows2b = this._buildTooltipRows({ date: _fdate2b, condition: _cond2b, maxT: forecastNumber(_fe2b?.temperature) ?? null, minT: forecastNumber(_fe2b?.templow) ?? null, precip: forecastNumber(_fe2b?.precipitation) ?? null, windSpeed: forecastNumber(_fe2b?.wind_speed) !== undefined ? Math.round(forecastNumber(_fe2b?.wind_speed) as number) : null, windBearDeg: _wbDeg2b, uomPrecip: (_wEntF2?.attributes?.precipitation_unit as string) || this.getUOM('precipitation'), uomWind: this._getWindUnit() });
          tooltip = html`<div class="fcasttooltipblock" id="fcast-summary-${i}" style="width:${days * 100}%;left:-${i * 100}%;">${unsafeHTML(_rows2b)}<span style="content:'';position:absolute;top:100%;left:${(100 / days / 2) + i * (100 / days)}%;margin-left:-7.5px;border-width:7.5px;border-style:solid;border-color:#FFA100 transparent transparent transparent;"></span></div>`;
      }

      htmlDays.push(html`
        <div class="day-horiz fcasttooltip">
          <ul class="f-slot-horiz">
            <li class="f-slot-horiz-text"><span class="${this._config.option_daily_forecast_date === true ? 'dayname dayname-with-date' : 'dayname'}">${forecastDate ? forecastDate.toLocaleDateString(this.locale, { weekday: 'short' }) : "---"}${this._config.option_daily_forecast_date === true && forecastDate ? html` ${forecastDate.toLocaleDateString(this.locale, { day: 'numeric', month: 'numeric' })}` : ''}</span></li>
            ${htmlIcon}
            ${this._config.option_show_temperature_chart ? html`` : minMax}
            ${pop}
            ${this._config.option_show_precipitation_chart ? html`` : pos}
            ${this._config.option_show_forecast_wind === true ? (() => {
              const fi = (this._config.option_show_current_day ? 0 : 1) + i;
              const fe = this.forecast1 && this.forecast1[fi];
              if (!fe || forecastNumber(fe.wind_speed) === undefined) return html``;
              const wSpeed = Math.round(forecastNumber(fe.wind_speed) as number);
              // Convert bearing: numeric degrees OR compass string → degrees
              const compassMap: {[k:string]:number} = (this.constructor as typeof PlatinumWeatherCard).COMPASS_DEG;
              let wBear: number | null = null;
              if (fe.wind_bearing !== undefined && fe.wind_bearing !== null) {
                const asNum = Number(fe.wind_bearing);
                if (!isNaN(asNum)) {
                  wBear = asNum;
                } else {
                  const key = String(fe.wind_bearing).toUpperCase().trim();
                  wBear = compassMap[key] ?? null;
                }
              }
              const arrowSvg = wBear !== null && isFinite(Number(wBear))
                ? `<svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 10 10" style="transform:rotate(${(Number(wBear) + 180) % 360}deg);display:inline-block;vertical-align:middle;margin-right:1px;"><polygon points="5,0 8.5,9 5,6.5 1.5,9" fill="currentColor"/></svg>`
                : '';
              return html`<li class="f-slot-horiz-text"><span>${unsafeHTML(arrowSvg)}${wSpeed}</span></li>`;
            })() : html``}

          </ul>
          ${tooltip}
        </div>
      `);
    }
    return html`
      <div class="daily-forecast-horiz-section section">
        ${htmlDays}
      </div>
    `;
  }

  private _renderVerticalDailyForecastSection(): TemplateResult {
    const htmlDays: TemplateResult[] = [];
    const days = this._config.daily_forecast_days || 5;

    for (var i = 0; i < days; i++) {
      const forecastDate = new Date();
      forecastDate.setDate(forecastDate.getDate() + i + (this._config.option_show_current_day ? 0 : 1));
      var htmlIcon: TemplateResult;
      var maxTemp: string | undefined;
      var minTemp: string | undefined;
      var pop: TemplateResult;
      var pos: TemplateResult;
      var fireDanger: TemplateResult;
      var condition: string | undefined; //tjl moved to here; changed to var


      if (this._config.entity_forecast_icon_1?.match('^weather.')) {
        // using a weather domain entity
        const iconEntity = this._config.entity_forecast_icon_1;

        //tjl using new forecast subscribe method
        if (this.forecast1 !== undefined ) {
          condition = this._getForecastPropFromWeather(this.forecast1, forecastDate, 'condition');
        }
      //const condition = this._getForecastPropFromWeather(this.hass.states[iconEntity].attributes.forecast, forecastDate, 'condition');
        if (condition === undefined) {
          break;
        }

        const url = { href: this._getIconUrl(iconEntity && condition ? this._weatherIcon(condition) : 'unknown', true) };
        htmlIcon = html`<i class="icon" data-icon="${url.href}" style="background: none, url(&quot;${this._iconSrc(url.href)}&quot;) no-repeat; background-size: contain;"></i><br>`;
      } else {
        // using sensor domain entities
        var start = this._config.entity_forecast_icon_1 ? this._config.entity_forecast_icon_1.match(/(\d+)(?!.*\d)/g) : false;
        const iconEntity = start && this._config.entity_forecast_icon_1 ? this._config.entity_forecast_icon_1.replace(/(\d+)(?!.*\d)/g, String(Number(start) + i)) : undefined;
        if (!iconEntity || this.hass.states[iconEntity] === undefined || this.hass.states[iconEntity].state === 'unknown') { // Stop adding forecast days as soon as an undefined entity is encountered
          break;
        }
        const url = { href: this._getIconUrl(this.hass.states[iconEntity] !== undefined ? this._weatherIcon(this.hass.states[iconEntity].state) : 'unknown', true) };
        htmlIcon = html`<i class="icon" data-icon="${url.href}" style="background: none, url(&quot;${this._iconSrc(url.href)}&quot;) no-repeat; background-size: contain;"></i><br>`;
      }

      //tjl Feature add for entity_summary_1.  Add support for weather entity using the forecast attribute 'condition'. 
      //tjl Use new forecast subscribe method
      if (this._config.entity_summary_1?.match('^weather.')) {
        if (this.forecast1 !== undefined ) {
          condition = this._getForecastPropFromWeather(this.forecast1, forecastDate, 'condition');
        }
        start = true;
        //tjl use the new formatEntityState method for formatting an entity's presentation state (sunny to Sunny).
        //  Since the we're using attribute 'condition' instead of actual state,
        //    formatEntityState supports a hack where you can force a textual state.  Ex. hass.formatEntityState(hass.states["light.my_light"], 'off');
        //    So get the forecast 'condtion' and make it the textual state.
        var summary = start ? html`
          <div class="f-summary-vert">${this.hass.states[this._config.entity_summary_1] ? this.hassExtended.formatEntityState(this.hass.states[this._config.entity_summary_1],condition) : "---"}</div>` : ``;
      } else {
        start = this._config.entity_summary_1 ? this._config.entity_summary_1.match(/(\d+)(?!.*\d)/g) : false;
        const summaryEntity = start && this._config.entity_summary_1 ? this._config.entity_summary_1.replace(/(\d+)(?!.*\d)/g, String(Number(start) + i)) : undefined;
        const _sumState = summaryEntity && this.hass.states[summaryEntity]
          ? (this._config.summary_1_use_attr && this._config.summary_1_name_attr
              ? this.hass.states[summaryEntity].attributes[this._config.summary_1_name_attr]
              : this.hass.states[summaryEntity].state)
          : "---";
        var summary = start ? html`
          <div class="f-summary-vert">${_sumState ?? "---"}</div>` : ``;
      }

      if (this._config.entity_forecast_max_1?.match('^weather.')) {

        //tjl using new forecast subscribe method
        if (this.forecast1 !== undefined ) {
          maxTemp = this._getForecastPropFromWeather(this.forecast1, forecastDate, 'temperature');
        }
      //maxTemp = this._getForecastPropFromWeather(this.hass.states[this._config.entity_forecast_max_1].attributes.forecast, forecastDate, 'temperature');

      } else {
        start = this._config.entity_forecast_max_1 ? this._config.entity_forecast_max_1.match(/(\d+)(?!.*\d)/g) : false;
        maxTemp = start && this._config.entity_forecast_max_1 ? this.hass.states[this._config.entity_forecast_max_1.replace(/(\d+)(?!.*\d)/g, String(Number(start) + i))].state : undefined;
      }
      if (this._config.entity_forecast_min_1?.match('^weather.')) {

       //tjl using new forecast subscribe method
        if (this.forecast1 !== undefined ) {
          minTemp = this._getForecastPropFromWeather(this.forecast1, forecastDate, 'templow');
        }
      //minTemp = this._getForecastPropFromWeather(this.hass.states[this._config.entity_forecast_min_1].attributes.forecast, forecastDate, 'templow');
      } else {
        start = this._config.entity_forecast_min_1 ? this._config.entity_forecast_min_1.match(/(\d+)(?!.*\d)/g) : false;
        minTemp = start && this._config.entity_forecast_min_1 ? this.hass.states[this._config.entity_forecast_min_1.replace(/(\d+)(?!.*\d)/g, String(Number(start) + i))].state : undefined;
      }
      const tempUnit = html`<div class="unit-temp-small">${this.getUOM("temperature")}</div>`;
      const min = minTemp ? html`
        <div class="f-slot-vert">
          <div class="temp-label">${tCard(this.locale, 'forecast_min_label')} </div>
          <div class="low-temp">${Number(minTemp).toLocaleString(this.locale, { minimumFractionDigits: this._config.option_forecast_decimals ? 1 : 0, maximumFractionDigits: this._config.option_forecast_decimals ? 1 : 0 })}</div>${tempUnit}
        </div>` : html`---`;
      const max = maxTemp ? html`
        <div class="f-slot-vert">
          <div class="temp-label">${tCard(this.locale, 'forecast_max_label')} </div>
          <div class="high-temp">${Number(maxTemp).toLocaleString(this.locale, { minimumFractionDigits: this._config.option_forecast_decimals ? 1 : 0, maximumFractionDigits: this._config.option_forecast_decimals ? 1 : 0 })}</div>${tempUnit}
        </div>` : html`---`;
      if (this._config.entity_pop_1?.match('^weather.')) {
        const popEntity = this._config.entity_pop_1;

       //tjl using new forecast subscribe method
        var popData: string | undefined;
        if (this.forecast1 !== undefined ) {
          popData = this._getForecastPropFromWeather(this.forecast1, forecastDate, 'precipitation_probability');
        }
      //const popData = this._getForecastPropFromWeather(this.hass.states[popEntity].attributes.forecast, forecastDate, 'precipitation_probability');
        pop = popEntity ? html`<div class="f-slot-vert"><div class="f-label">${tCard(this.locale, 'forecast_chance_of_rain')} </div>
        <div class="pop">${this.hass.states[popEntity] ? percentOrDashes(popData) : "---"}</div><div class="unit">%</div></div>` : html``;
      } else {
        start = this._config.entity_pop_1 ? this._config.entity_pop_1.match(/(\d+)(?!.*\d)/g) : false;
        const popEntity = start && this._config.entity_pop_1 ? this._config.entity_pop_1.replace(/(\d+)(?!.*\d)/g, String(Number(start) + i)) : undefined;
        pop = start ? html`
          <div class="f-slot-vert"><div class="f-label">${tCard(this.locale, 'forecast_chance_of_rain')} </div>
          <div class="pop">${popEntity && this.hass.states[popEntity] ? percentOrDashes(this.hass.states[popEntity].state) : "---"}</div><div class="unit">%</div></div>` : html``;
      }
      if (this._config.entity_pos_1?.match('^weather.')) {
        const posEntity = this._config.entity_pos_1;

       //tjl using new forecast subscribe method
        var posData: string | undefined;
        if (this.forecast1 !== undefined ) {
          posData = this._getForecastPropFromWeather(this.forecast1, forecastDate, 'precipitation');
        }
      //const posData = this._getForecastPropFromWeather(this.hass.states[posEntity].attributes.forecast, forecastDate, 'precipitation');
        pos = posEntity ? html`<div class="f-slot-vert"><div class="f-label">${tCard(this.locale, 'forecast_possible_rain')} </div>
        <div class="pos">${this.hass.states[posEntity] && posData !== undefined ? this._localNumber(posData) : "---"}</div><div class="unit">${this._precipUnit(posEntity)}</div></div>` : html``;
      } else {
        start = this._config.entity_pos_1 ? this._config.entity_pos_1.match(/(\d+)(?!.*\d)/g) : false;
        const posEntity = start && this._config.entity_pos_1 ? this._config.entity_pos_1.replace(/(\d+)(?!.*\d)/g, String(Number(start) + i)) : undefined;
        pos = start ? html`
          <div class="f-slot-vert"><div class="f-label">${tCard(this.locale, 'forecast_possible_rain')} </div>
          <div class="pos">${posEntity && this.hass.states[posEntity] ? this._localNumber(this.hass.states[posEntity].state) : "---"}</div>
          <div class="unit">${this.getUOM('precipitation')}</div></div>` : html``;
      }

      //tjl Feature add for entity_extended_1  Add support for weather entity 
      //  This will require use of configured daily_extended_name_attr. 
      //tjl Use new forecast subscribe method
      var extended: TemplateResult = html``;
      if (this._config.entity_extended_1?.match('^weather.')) {
        if (this.forecast1 !== undefined ) {
          var attrib: string | undefined;
          attrib = undefined;
          if (this._config.daily_extended_use_attr === true) {
            if (this._config.daily_extended_name_attr !== undefined) {
              attrib = this._getForecastPropFromWeather(this.forecast1, forecastDate, this._config.daily_extended_name_attr);
            }
          }  else {
            attrib = "daily_extended_use_attr: - must be set to true when entity_extended_1 is set to a weather entity";
          }
          if (attrib !== undefined) 
          extended = attrib ? html`<div class="f-extended">${attrib}</div>` : html``;
        }


      } else {
        start = this._config.entity_extended_1 && i < (this._config.daily_extended_forecast_days !== 0 ? this._config.daily_extended_forecast_days || 7 : 0) ? this._config.entity_extended_1.match(/(\d+)(?!.*\d)/g) : false;
      //var extended: TemplateResult = html``;//tjl move this higher up to cover both sensor entities and new weather entity
        if (i < (this._config.daily_extended_forecast_days ? this._config.daily_extended_forecast_days : 7)) {
          if (this._config.daily_extended_use_attr === true) {
            start = this._config.entity_extended_1 ? this._config.entity_extended_1.match(/(\d+)(?!.*\d)/g) : false;
            const extendedEntity = start && this._config.entity_extended_1 ? this._config.entity_extended_1.replace(/(\d+)(?!.*\d)/g, String(Number(start) + i)) : this._config.entity_extended_1;
            if (extendedEntity && this.hass.states[extendedEntity] !== undefined) {
              start = this._config.daily_extended_name_attr && i < (this._config.daily_extended_forecast_days !== 0 ? this._config.daily_extended_forecast_days || 7 : 0) ? this._config.daily_extended_name_attr.match(/(\d+)(?!.*\d)/g) : false;
              const attribute = start == null && extendedEntity && this._config.daily_extended_name_attr ? this.hass.states[extendedEntity].attributes[this._config.daily_extended_name_attr] : start && this._config.daily_extended_name_attr && extendedEntity ? this._config.daily_extended_name_attr.replace(/(\d+)(?!.*\d)/g, String(Number(start) + i)).toLowerCase().split(".").reduce((retval, value) => retval !== undefined ? retval[value] : undefined, this.hass.states[extendedEntity].attributes) : undefined;
              extended = attribute ? html`<div class="f-extended">${attribute}</div>` : html``;
            }
          } else {
            const extendedEntity = start && this._config.entity_extended_1 ? this._config.entity_extended_1.replace(/(\d+)(?!.*\d)/g, String(Number(start) + i)) : undefined;
            extended = start ? html`<div class="f-extended">${extendedEntity && this.hass.states[extendedEntity] ? this.hass.states[extendedEntity].state :
              "---"}</div>` : html``;
          }
        }
      }

      start = this._config.entity_fire_danger_1 ? this._config.entity_fire_danger_1.match(/(\d+)(?!.*\d)/g) : false;
      fireDanger = html``;
      const fireDangerEntity = start && this._config.entity_fire_danger_1 ? this._config.entity_fire_danger_1.replace(/(\d+)(?!.*\d)/g, String(Number(start) + i)) : undefined;
      if ((start) && (fireDangerEntity)) {
        var fireStyle = this._config.option_daily_color_fire_danger !== false && this.hass.states[fireDangerEntity].attributes.color_fill ? `background-color:${this.hass.states[fireDangerEntity].attributes.color_fill}; color:${this.hass.states[fireDangerEntity].attributes.color_text};` : "";
        if (this._config.option_daily_color_fire_danger === false) {
          fireDanger = start && this.hass.states[fireDangerEntity].state !== 'unknown' ? html`
          <div class="f-firedanger-vert">${fireDangerEntity && this.hass.states[fireDangerEntity] ? this.hass.states[fireDangerEntity].state : "---"}</div>` : html``;
        } else {
          if (fireStyle === '') {
            fireStyle = "font-weight:300;";
          }
          fireDanger = start && this.hass.states[fireDangerEntity].state !== 'unknown' ? html`
          <div class="f-firedanger-vert">
            <p class="fire-danger-text-color" style="${fireStyle}">${fireDangerEntity && this.hass.states[fireDangerEntity] ? this.hass.states[fireDangerEntity].state.toUpperCase() : "---"}</p>
          </div>` : html``;
        }
      }

      htmlDays.push(html`
        <div class="day-vert fcasttooltip">
          <div class="day-vert-top">
            <div class="dayname-vert">${forecastDate ? forecastDate.toLocaleDateString(this.locale, { weekday: 'short' }) : "---"}${this._config.option_daily_forecast_date === true && forecastDate ? html` ${forecastDate.toLocaleDateString(this.locale, { day: 'numeric', month: 'numeric' })}` : ''}</div>
            ${summary}
          </div>
          <div>
            ${fireDanger}
          </div>
          <div class="day-vert-middle">
            <div class="day-vert-dayicon">
              ${htmlIcon}
            </div>
            <div class="day-vert-temps">
              ${min}
              ${max}
            </div>
            <div class="day-vert-rain">
              ${pop}
              ${pos}
            </div>
          </div>
          <div class="day-vert-bottom">
            ${extended}
          </div>
        </div>
      `);
    }

    return html`
      <div class="daily-forecast-vert-section section">
        ${htmlDays}
      </div>
    `;
  }

  // The entry of a date that a figure of the day is read from, and the key it is under there. For a date with two entries
  // (twice daily) the figures are the day's, and the low is the night's temperature.
  private _forecastSource(forecast: Array<any> | undefined, date: Date, propKey: string): { entry: Record<string, unknown>; key: string } | undefined {
    if (!forecast) return undefined;
    const day = date.toDateString();
    const forecastForThisDay = forecast.filter(o => new Date(o.datetime).toDateString() === day);
    // Home Assistant says is_daytime on the entries of a twice-daily forecast. The card read `daytime`, which no provider
    // says, so for a date with two entries it found neither and the strip and the charts stayed empty (#35); the old name
    // is still read, for whatever gave it.
    const isDay = (o: any): boolean | undefined => (typeof o.is_daytime === 'boolean' ? o.is_daytime : o.daytime);
    if (forecastForThisDay.length === 1) {
      const only = forecastForThisDay[0];
      // The one entry of a date can be a night, with no day before it: the evening's first entry of a twice-daily forecast.
      // Its temperature is a low, and showing it as the high of the day was wrong.
      if (isDay(only) === false) {
        if (propKey === 'temperature') return undefined;
        if (propKey === 'templow') return { entry: only, key: 'temperature' };
      }
      return { entry: only, key: propKey };
    }
    else if (forecastForThisDay.length >= 2) {
      const dayForecast = forecastForThisDay.find(o => isDay(o) === true);
      const nightForecast = forecastForThisDay.find(o => isDay(o) === false);

      //Get low temp from night forecast
      if (propKey === 'templow') return nightForecast ? { entry: nightForecast, key: 'temperature' } : undefined;
      return dayForecast ? { entry: dayForecast, key: propKey } : undefined;
    }

    return undefined;
  }

  // A figure of the day, as text, or undefined when the provider gave none: null and, for a number, text that is not one (#133).
  private _getForecastPropFromWeather(forecast: Array<any> | undefined, date: Date, propKey: string): string | undefined {
    const src = this._forecastSource(forecast, date, propKey);
    const v = src ? forecastValue(src.entry, src.key) : undefined;
    return v !== undefined ? String(v) : undefined;
  }

  // Whether the provider has the key at all for that day, whatever its value. A provider that has a chance of rain but none for
  // tomorrow says null (DWD from MOSMIX_S), and that is no fault of the configuration: the strip shows its dashes, and the
  // warning is for a provider that does not have the key (#133).
  private _forecastHasProp(forecast: Array<any> | undefined, date: Date, propKey: string): boolean {
    const src = this._forecastSource(forecast, date, propKey);
    return src !== undefined && Object.prototype.hasOwnProperty.call(src.entry, src.key);
  }

  private _getCardSizeDailyForecastSection(): number {
    var sectionHeight = 0;
    if (this._config.show_section_daily_forecast !== false) {
      if (this._config.daily_forecast_layout !== 'vertical') {
        // Horizontal layout
        sectionHeight += 146;
      } else {
        // Vertical layout
        // Add the stats part of each day
        sectionHeight += 18 + (this._config.daily_forecast_days || 5) * 87;
        // Add the guess for the extended forecast text (guess at 2 lines per forecast)
        if (this._config.daily_extended_forecast_days !== 0) {
          sectionHeight += Math.min(this._config.daily_forecast_days || 5, this._config.daily_extended_forecast_days || 7) * 48;
        }
      }
    }
    return sectionHeight;
  }



  /** Returns wind speed unit from entity attribute, with robust fallback (never returns m/s for metric) */
  private _getWindUnit(): string {
    // the forecast is the weather entity's, in its units (HA converts it to them)
    const fromEnt = this._entityUnit(this._config.weather_entity, 'wind_speed_unit');
    if (fromEnt) return fromEnt;
    // HA unit_system.wind_speed can be 'm/s' for metric — weather entities typically use km/h
    const sys = this.hass.config?.unit_system?.wind_speed;
    if (sys && sys !== 'm/s') return sys;
    return this.hass.config?.unit_system?.length === 'km' ? 'km/h' : 'mph';
  }

  /** Translates common unit strings to the app language */
  private _localizeUnit(unit: string): string {
    // Card locale wins; when Auto, fall back to the HA UI language
    return tUnit(this.locale || this.hass?.language, unit);
  }

  /**
   * Builds unified tooltip row HTML used by both forecast and chart tooltips.
   * Returns an HTML string ready for insertion into a fcasttooltipblock.
   */
  // Anything interpolated into an HTML string that later reaches unsafeHTML must
  // pass through here. Entity attributes and forecast descriptions are attacker-
  // influenced data (a crafted attribute could otherwise inject markup or script).
  private static _escapeHtml(value: unknown): string {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  private _buildTooltipRows(opts: {
    date?: string;
    condition?: string;
    maxT?: number | null;
    minT?: number | null;
    precip?: number | null;
    windSpeed?: number | null;
    windBearDeg?: number | null;
    uomPrecip?: string;
    uomWind?: string;
  }): string {
    const { date, condition, maxT, minT, precip, windSpeed, windBearDeg, uomPrecip = '', uomWind = '' } = opts;
    let rows = '';

    const esc = (v: unknown): string => (this.constructor as typeof PlatinumWeatherCard)._escapeHtml(v);
    if (date) {
      rows += `<div class="fcasttooltiptext" style="color:#fff;font-weight:600;border-bottom:1px solid rgba(255,255,255,0.25);padding-bottom:3px;margin-bottom:4px;">${esc(date)}</div>`;
    }
    if (condition) {
      rows += `<div class="fcasttooltiptext" style="color:#fff;margin-bottom:2px;">${esc(condition)}</div>`;
    }
    // A missing value can arrive as null from the provider or as NaN after
    // conversion, so test for a usable number rather than for null alone.
    const usable = (v: unknown): v is number => typeof v === 'number' && isFinite(v);
    if (usable(maxT)) {
      rows += `<div class="fcasttooltiptext" style="color:#fff;margin-top:2px;"><b style="color:#ef5350;">↑ ${Math.round(maxT)}°</b>&nbsp;&nbsp;<b style="color:#90caf9;">↓ ${usable(minT) ? Math.round(minT) + '°' : '---'}</b></div>`;
    }
    if (usable(precip) && precip > 0) {
      rows += `<div class="fcasttooltiptext" style="color:#fff;">💧 ${this._localNumber(precip, 1)} ${esc(this._localizeUnit(uomPrecip))}</div>`;
    }
    if (windSpeed !== undefined && windSpeed !== null) {
      const arrow = windBearDeg !== null && windBearDeg !== undefined && isFinite(Number(windBearDeg))
        ? `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 10 10" style="transform:rotate(${(Number(windBearDeg)+180)%360}deg);display:inline-block;vertical-align:middle;margin-right:2px;"><polygon points="5,0 8.5,9 5,6.5 1.5,9" fill="currentColor"/></svg>`
        : '';
      rows += `<div class="fcasttooltiptext" style="color:#fff;">${arrow}${windSpeed} ${esc(this._localizeUnit(uomWind))}</div>`;
    }
    return rows;
  }

  // Hourly forecast: a continuous line over time, which is the shape the data
  // actually has. Twenty-four hours will not fit as columns the way five days
  // do, and an hourly temperature is one number rather than a max and a min —
  // so this is a chart first, with the hours labelled beneath it, rather than
  // the daily section at a finer grain.
  // Columns, like the daily strip, rather than a line chart. An hourly
  // temperature is one number and the hours want reading one at a time — which
  // is what a column does and a line does not. It also keeps one visual
  // language across the card: the days above look like this too.
  private _renderHourlyForecastSection(): TemplateResult {
    const forecast = this.hourlyForecast;
    if (!forecast || forecast.length === 0) return html``;

    const decimals = this._config?.option_today_temperature_decimals === true ? 1 : 0;
    const showRain = this._config?.option_hourly_precipitation !== false
      && forecast.some((f) => (forecastNumber(f.precipitation) ?? 0) > 0);
    // The chance of rain, as the amount is: under the hours that have one, and the row is dropped when the whole span is dry or
    // the provider gives none (discussion #34). On unless turned off: the strip is new in this version.
    const showPop = this._config?.option_hourly_pop !== false
      && forecast.some((f) => Math.round(forecastNumber(f.precipitation_probability) ?? 0) > 0);
    const showWind = this._config?.option_hourly_wind === true;
    const shadeNight = this._config?.option_hourly_shade_night !== false;
    const lat = this.hass?.config?.latitude;
    const lon = this.hass?.config?.longitude;
    const canShade = shadeNight && typeof lat === 'number' && typeof lon === 'number';

    const columns = forecast.map((f) => {
      const when = new Date(f.datetime);
      const time = isNaN(when.getTime()) ? '' : when.toLocaleTimeString(this.locale, {
        hour: '2-digit', minute: '2-digit',
      });

      const condition = String(f.condition ?? '');
      // Day or night, for the hour itself: what the provider says of it, else where the sun is then. Not what the sun entity
      // says now: these hours have not happened yet. And not the shading of the nights, which is another choice.
      const hourIsNight = typeof (f as { is_daytime?: unknown }).is_daytime === 'boolean'
        ? !(f as { is_daytime: boolean }).is_daytime
        : typeof lat === 'number' && typeof lon === 'number' && !isNaN(when.getTime())
          && sunElevation(when, lat, lon) < -0.833;
      const url = this._getIconUrl(condition ? this._weatherIcon(condition) : 'unknown', true, hourIsNight);

      const t = forecastNumber(f.temperature);
      const temp = t !== undefined
        ? `${t.toLocaleString(this.locale, {
            minimumFractionDigits: decimals, maximumFractionDigits: decimals })}°`
        : '---';

      // Night is worked out rather than read: the sun entity says where the sun
      // is now, and these are hours that have not happened yet.
      const night = canShade && sunElevation(when, lat as number, lon as number) < -0.833;

      const windBits: string[] = [];
      if (showWind) {
        const ws = forecastNumber(f.wind_speed);
        if (ws !== undefined) {
          // The unit comes from the entity the number came from, not from the
          // system settings — the mistake behind #20, and the forecast entity
          // is exactly where the two are most likely to disagree: Met.no
          // publishes km/h while a metric system says m/s, so labelling from
          // the system turns 12 km/h into '12 m/s'.
          const unit = this._entityUnit(this._config?.entity_hourly, 'wind_speed_unit')
            ?? this.getUOM('wind_speed');
          windBits.push(`${Math.round(ws)}${unit}`);
        }
      }

      const chance = Math.round(forecastNumber(f.precipitation_probability) ?? 0);
      const pop = showPop
        ? html`<div class="hourly-pop">${chance > 0 ? `${chance}%` : ''}</div>`
        : html``;

      const p = forecastNumber(f.precipitation) ?? 0;
      // Only where something is expected: a column of zeroes is noise, and the
      // row is dropped entirely when the whole span is dry.
      const rain = showRain
        ? html`<div class="hourly-rain">${p > 0
            ? `${p.toLocaleString(this.locale, {
                minimumFractionDigits: 1, maximumFractionDigits: 1 })}${this._precipUnit(undefined)}`
            : ''}</div>`
        : html``;

      return html`
        <div class="hourly-col${night ? ' hourly-night' : ''}">
          <div class="hourly-time">${time}</div>
          <i class="icon hourly-icon" data-icon="${url}" style="background: none, url(&quot;${this._iconSrc(url)}&quot;) no-repeat; background-size: contain;"></i>
          <div class="hourly-temp">${temp}</div>
          ${pop}
          ${rain}
          ${showWind ? html`<div class="hourly-wind">${windBits.join('')}</div>` : html``}
        </div>
      `;
    });

    return html`
      <div class="hourly-section">
        <div class="hourly-scroll">
          <div class="hourly-row">${columns}</div>
        </div>
      </div>
    `;
  }

  // The sensor for day i of a per-day series: the configured entity with the number
  // at the end of its name stepped on by i, exactly as the forecast strip does it.
  // Undefined for a weather entity, a name with no number, or nothing configured.
  private _perDayEntity(key: string, i: number): string | undefined {
    const base = (this._config as unknown as Record<string, unknown>)[key];
    if (typeof base !== 'string' || base.match('^weather.')) return undefined;
    const start = base.match(/(\d+)(?!.*\d)/g);
    return start ? base.replace(/(\d+)(?!.*\d)/g, String(Number(start) + i)) : undefined;
  }

  // The chart's days, read from per-day sensors instead of a forecast array.
  private _perDaySensorChartData(days: number): { maxT: number; minT: number; precip: number; windSpeed: number | null; windBear: number | null; datetime: string }[] {
    const out: { maxT: number; minT: number; precip: number; windSpeed: number | null; windBear: number | null; datetime: string }[] = [];
    const value = (key: string, i: number): number => {
      const entity = this._perDayEntity(key, i);
      const state = entity ? this.hass.states[entity]?.state : undefined;
      return state === undefined || state === '' ? NaN : Number(state);
    };
    for (let i = 0; i < days; i++) {
      // same cut-off as the strip: no icon sensor for this day means no day
      const icon = this._perDayEntity('entity_forecast_icon_1', i);
      if (!icon || this.hass.states[icon] === undefined) break;
      const day = new Date();
      day.setDate(day.getDate() + i + (this._config.option_show_current_day ? 0 : 1));
      const rain = value('entity_pos_1', i);
      out.push({
        // a sensor that is unavailable is a gap in the line, which the drawing
        // already copes with; it must not become a zero
        maxT: value('entity_forecast_max_1', i),
        minT: value('entity_forecast_min_1', i),
        // but in the rain scale a NaN would take every bar with it
        precip: isFinite(rain) ? rain : 0,
        windSpeed: null,
        windBear: null,
        datetime: day.toISOString(),
      });
    }
    return out;
  }

  private _renderChartSection(): TemplateResult {
    // The boxes of the values follow the mode of Home Assistant: dark with white text as they always were in dark mode (and when the mode is not
    // known), light with the text colour of the theme in light mode, where the dark boxes were patches. --pwcc-chart-label-background and
    // --pwcc-chart-label-color set them by hand.
    const lightMode = (this.hass as unknown as { themes?: { darkMode?: boolean } } | undefined)?.themes?.darkMode === false;
    const labelBg = lightMode ? 'rgba(255,255,255,0.9)' : 'rgba(10,14,24,0.85)';
    const labelBgRain = lightMode ? 'rgba(255,255,255,0.9)' : 'rgba(10,14,24,0.9)';
    const labelFg = lightMode ? 'var(--primary-text-color, #212121)' : '#fff';
    if (this._config.show_section_charts === false) return html``;
    // A forecast array comes from a weather entity. A card configured the way the
    // original Platinum card was — per-day sensors, entity_forecast_*_1 with a
    // trailing number — has none, and used to get no chart at all, silently, beside
    // a forecast strip that worked. It reads the same sensors the strip does.
    const sensorMode = !this.forecast1 || this.forecast1.length === 0;
    // From sensors, a chart needs the sensor it plots: temperatures without a maximum
    // sensor, or rain without one, would be a chart of nothing but zeroes.
    const showTemp   = this._config.option_show_temperature_chart === true
      && (!sensorMode || this._perDayEntity('entity_forecast_max_1', 0) !== undefined);
    const showPrecip = this._config.option_show_precipitation_chart === true
      && (!sensorMode || this._perDayEntity('entity_pos_1', 0) !== undefined);
    if (!showTemp && !showPrecip) return html``;

    const days = this._config.daily_forecast_days || 5;

    const compassMapC = (this.constructor as typeof PlatinumWeatherCard).COMPASS_DEG;
    const data: { maxT: number; minT: number; precip: number; windSpeed: number | null; windBear: number | null; datetime: string }[]
      = sensorMode ? this._perDaySensorChartData(days) : [];
    // Resolve each day by date, exactly like the daily forecast strip does, so the
    // chart can never plot a day the strip is not showing (indices and dates drift
    // apart when the provider's forecast array starts on a different day).
    // (Only for a forecast array; the sensors were read above.)
    for (let i = 0; !sensorMode && i < days; i++) {
      const forecastDate = new Date();
      forecastDate.setDate(forecastDate.getDate() + i + (this._config.option_show_current_day ? 0 : 1));
      const prop = (key: string): string | undefined => this._getForecastPropFromWeather(this.forecast1, forecastDate, key);
      // same cut-off rule as the strip: no condition for this day means no day
      if (prop('condition') === undefined) break;
      const maxS = prop('temperature');
      const minS = prop('templow');
      const wsS  = prop('wind_speed');
      const wbRawC = prop('wind_bearing');
      let wbDegC: number | null = null;
      if (wbRawC !== undefined) { const nc = Number(wbRawC); wbDegC = !isNaN(nc) ? nc : (compassMapC[String(wbRawC).toUpperCase().trim()] ?? null); }
      data.push({
        maxT:      Number(maxS ?? 0),
        minT:      Number(minS ?? maxS ?? 0),
        precip:    Number(prop('precipitation') ?? 0),
        windSpeed: wsS !== undefined ? Math.round(Number(wsS)) : null,
        windBear:  wbDegC,
        datetime:  String(prop('datetime') ?? ''),
      });
    }
    if (data.length === 0) return html``;

    // #73: the height of the temperature area is option_chart_height, 75 px when it is not set, and every position below is taken from it:
    // the margins of the lines, the bars, the labels and the strip under them. The labels grow with it, from 8 px at 75 to at most 13 px,
    // so that a tall chart on a wall tablet can be read and a short one still holds its labels.
    const _chartSet = Number(this._config.option_chart_height);
    const chartH  = isFinite(_chartSet) && _chartSet > 0 ? Math.min(1000, Math.max(40, _chartSet)) : 75;
    const k       = chartH / 75;
    const tempH   = showTemp   ? chartH : 52 * k;
    const fs      = Math.min(13, Math.max(8, Math.round(8 + 5 * (chartH - 75) / 175))); // 8 px at 75, 13 px from 250, in a line between
    // The box of a label: its line, 2 px of padding and 1.6 px of border. The line is set, not left to the theme's font: in Home Assistant the
    // line of Roboto is taller, and the labels sat 2 to 3 px below their points on the lines.
    const BH = fs + 5;
    const totalH  = tempH + (showPrecip ? BH + 3 : 0); // a strip for the rain labels below if precip enabled
    const MIN_SEP = BH + 5;

    // ── Pre-calculate y positions with min separation ──────────────────────
    // A provider that omits a day sends null, which becomes NaN here — and a
    // single NaN inside Math.max poisons the scale, so every point in the chart
    // turns into NaN and the whole line disappears rather than just a gap.
    const tAll = showTemp ? data.flatMap(d => [d.maxT, d.minT]).filter(t => isFinite(t)) : [];
    const tMax2 = showTemp && tAll.length ? Math.max(...tAll) : 0;
    const tMin2 = showTemp && tAll.length ? Math.min(...tAll) : 0;
    const tRng2 = tMax2 - tMin2 || 1;
    const tTop2 = 16 * k;
    const tBot2 = tempH - 16 * k;
    const tyRaw = (t: number) => tTop2 + (tMax2 - t) / tRng2 * (tBot2 - tTop2);

    const tempYs: { maxY: number; minY: number }[] = data.map(d => {
      let maxY = tyRaw(d.maxT);
      let minY = tyRaw(d.minT);
      const sep = minY - maxY;
      if (sep < MIN_SEP) {
        const push = (MIN_SEP - sep) / 2;
        maxY -= push;
        minY += push;
      }
      return { maxY, minY };
    });

    // ── SVG overlay for temperature lines ─────────────────────────────────
    const n = data.length;
    const cw = 100 / n;
    const cx2 = (i: number) => (i + 0.5) * cw;
    const linesSvg = showTemp ? (() => {
      const maxPts = tempYs.map((y, i) => isFinite(y.maxY) ? `${cx2(i)},${y.maxY}` : '')
        .filter(Boolean).join(' ');
      const minPts = tempYs.map((y, i) => isFinite(y.minY) ? `${cx2(i)},${y.minY}` : '')
        .filter(Boolean).join(' ');
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 ${totalH}" preserveAspectRatio="none"` +
        ` style="position:absolute;top:0;left:0;width:100%;height:${totalH}px;overflow:visible;pointer-events:none;">` +
        `<polyline points="${maxPts}" fill="none" stroke="rgba(255,152,0,0.9)" stroke-width="1.5" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/>` +
        `<polyline points="${minPts}" fill="none" stroke="rgba(90,150,210,0.9)" stroke-width="1.5" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/>` +
        (showPrecip ? (() => {
          // baseline at bottom of temp area
          return `<line x1="0" y1="${tempH}" x2="100" y2="${tempH}" stroke="rgba(115,198,239,0.2)" stroke-width="0.5" vector-effect="non-scaling-stroke"/>`;
        })() : '') +
        `</svg>`;
    })() : '';

    // Precipitation unit: entity attribute first (HA converts forecast values
    // to this unit), then unit-system fallback; localized for display
    const _precipRawUnit = sensorMode
      ? this._precipUnit(this._perDayEntity('entity_pos_1', 0))
      : (this._config.entity ? (this.hass.states[this._config.entity]?.attributes?.precipitation_unit as string | undefined) : undefined)
        || this.getUOM('precipitation');
    const _precipUnit = this._localizeUnit(_precipRawUnit);
    // The bars are drawn against at least this much rain (#47): scaled to the wettest day alone, its bar stood at 85% of the height whether
    // it was 0.3 mm or 30 mm. 10 mm, or 0.4 in, unless option_precip_chart_min says otherwise; 0 is the scale of the wettest day. A day
    // wetter than the floor still reaches the top, as Weather Chart Card does with suggestedMax: nothing is cut off.
    const _precipSet = Number(this._config.option_precip_chart_min);
    const _precipFloor = isFinite(_precipSet) && this._config.option_precip_chart_min !== undefined && this._config.option_precip_chart_min !== null && String(this._config.option_precip_chart_min) !== ''
      ? Math.max(0, _precipSet)
      : (/^\s*in(ch(es)?)?\s*$/i.test(String(_precipRawUnit ?? '')) ? 0.4 : /^\s*cm\s*$/i.test(String(_precipRawUnit ?? '')) ? 1 : 10);

    // ── Per-column HTML ────────────────────────────────────────────────────
    const colItems = data.map((d, i) => {
      let colHtml = '';
      // A day the provider left empty has no position on the scale; drawing its
      // label at top:NaNpx puts it in an arbitrary place, so omit it instead.
      if (showTemp && isFinite(tempYs[i].maxY) && isFinite(tempYs[i].minY)) {
        const maxTop = tempYs[i].maxY - BH / 2;
        const minTop = tempYs[i].minY - BH / 2;
        colHtml += `<div style="position:absolute;top:${maxTop}px;left:50%;transform:translateX(-50%);border:0.8px solid rgba(255,152,0,0.9);border-radius:2.5px;background:var(--pwcc-chart-label-background, ${labelBg});padding:1px 4px;font-size:${fs}px;line-height:${fs + 1.4}px;color:var(--pwcc-chart-label-color, ${labelFg});white-space:nowrap;">${Math.round(d.maxT)}°</div>`;
        colHtml += `<div style="position:absolute;top:${minTop}px;left:50%;transform:translateX(-50%);border:0.8px solid rgba(90,150,210,0.9);border-radius:2.5px;background:var(--pwcc-chart-label-background, ${labelBg});padding:1px 4px;font-size:${fs}px;line-height:${fs + 1.4}px;color:var(--pwcc-chart-label-color, ${labelFg});white-space:nowrap;">${Math.round(d.minT)}°</div>`;
      }
      if (showPrecip) {
        const pMax  = Math.max(...data.map(x => x.precip), _precipFloor, 0.1);
        const maxBarH = tempH * 0.85; // bars use up to 85% of the temp area height
        if (d.precip > 0) {
          const bH    = Math.max((d.precip / pMax) * maxBarH, 2);
          const bTop  = tempH - bH;
          const label = (this.constructor as typeof PlatinumWeatherCard)._escapeHtml(this._localNumber(d.precip, d.precip % 1 === 0 ? 0 : 1) + ' ' + _precipUnit);
          // Bar behind everything (z-index 0), rising from bottom of temp area
          colHtml = `<div style="position:absolute;top:${bTop}px;left:0;right:0;height:${bH}px;background:rgba(151,230,255,0.50);border-radius:2px 2px 0 0;z-index:0;"></div>` + colHtml;
          // Label centered ON the baseline
          colHtml += `<div style="position:absolute;top:${tempH - Math.floor(BH / 2)}px;left:50%;transform:translateX(-50%);border:0.8px solid rgba(115,198,239,0.85);border-radius:2.5px;background:var(--pwcc-chart-label-background, ${labelBgRain});padding:1px 4px;font-size:${fs}px;line-height:${fs + 1.4}px;color:var(--pwcc-chart-label-color, ${labelFg});white-space:nowrap;">${label}</div>`;
        } else {
          // 0mm: subtle dash at baseline
          colHtml += `<div style="position:absolute;top:${tempH - 1}px;left:0;right:0;height:2px;background:rgba(151,230,255,0.15);border-radius:1px;"></div>`;
        }
      }
      const colDivH = totalH;
      // Hover tooltip (same CSS mechanism as forecast section)
      const locale = this.locale; // undefined → browser/HA locale
      const ttDate = d.datetime ? new Date(d.datetime).toLocaleDateString(locale, { weekday: 'long', month: 'short', day: 'numeric' }) : '';
      // wind arrow built in _buildTooltipRows via _getWindUnit()
      // Get condition text from entity_summary_1 — same mechanism as forecast tooltip
      const _summaryStart = this._config.entity_summary_1 ? this._config.entity_summary_1.match(/(\d+)(?!.*\d)/g) : false;
      let _chartCond = '';
      if (this._config.entity_summary_1?.match('^weather.')) {
        // resolve by date, consistent with how this chart's data rows were built
        const _chartDate = d.datetime ? new Date(d.datetime) : null;
        const _chartProp = (key: string): string | undefined =>
          _chartDate ? this._getForecastPropFromWeather(this.forecast1, _chartDate, key) : undefined;
        _chartCond = String(_chartProp('detailed_description') ?? _chartProp('condition') ?? '');
      } else if (_summaryStart && this._config.entity_summary_1) {
        const _summaryEntity = this._config.entity_summary_1.replace(/(\d+)(?!.*\d)/g, String(Number(_summaryStart) + i));
        const _summaryState = this.hass.states[_summaryEntity];
        // the attribute when "Use attribute" is on, as the tooltip of the days across and the text of the days down read it (#39)
        _chartCond = !_summaryState ? ''
          : this._config.summary_1_use_attr && this._config.summary_1_name_attr
            ? String(_summaryState.attributes?.[this._config.summary_1_name_attr] ?? '')
            : _summaryState.state;
      }
      const _uomWind = this._getWindUnit();
      const _uomPrecip = sensorMode
        ? this._precipUnit(this._perDayEntity('entity_pos_1', 0))
        : (this._config.entity ? (this.hass.states[this._config.entity]?.attributes?.precipitation_unit as string | undefined) : undefined) || this.getUOM('precipitation');
      const ttRows3 = this._buildTooltipRows({ date: ttDate, condition: _chartCond, maxT: showTemp ? d.maxT : null, minT: showTemp ? d.minT : null, precip: d.precip, windSpeed: d.windSpeed, windBearDeg: d.windBear, uomPrecip: _uomPrecip, uomWind: _uomWind });
      const tooltipHtml = `<div class="fcasttooltipblock" style="width:${data.length * 100}%;left:-${i * 100}%;">`
        + ttRows3
        + `<span style="position:absolute;top:100%;left:${(100/data.length/2)+i*(100/data.length)}%;margin-left:-7.5px;border-width:7.5px;border-style:solid;border-color:#FFA100 transparent transparent transparent;"></span>`
        + `</div>`;
      return `<div class="day-horiz fcasttooltip" style="position:relative;height:${colDivH}px;overflow:visible;">${tooltipHtml}${colHtml}</div>`;
    }).join('');

    return html`<div class="daily-forecast-horiz-section section"
        style="position:relative;margin-top:4px;margin-bottom:4px;padding-top:0;padding-bottom:0;">
      ${unsafeHTML(linesSvg + colItems)}
    </div>`;
  }

  // The two views share a section and a pair of tabs, the way Home Assistant's
  // own more-info dialog does. Hours and days answer different questions —
  // "will I get wet walking home" against "is the weekend any good" — and the
  // familiar shape for that is a switch, not two blocks of the card.
  // Two switches rather than a three-way select: the daily section already has
  // one, so giving the hours theirs produces the three useful states on its own
  // — days, hours, or both with tabs — and a fourth that simply shows nothing,
  // which is what turning both off ought to do anyway.
  private get _forecastMode(): 'daily' | 'hourly' | 'both' | 'none' {
    const days = this._config?.show_section_daily_forecast !== false;
    const hours = this._config?.show_section_hourly_forecast === true
      && !!this._config?.entity_hourly;
    if (days && hours) return 'both';
    if (hours) return 'hourly';
    if (days) return 'daily';
    return 'none';
  }

  private _renderForecastTabs(): TemplateResult {
    // Tabs are for choosing, so they only appear when there is a choice: with
    // one view configured they would be a control that does nothing.
    if (this._forecastMode !== 'both') return html``;
    if (!this.hourlyForecast) return html``;
    // The card itself listens for taps, and a tap_action of navigate would
    // carry a tab click off to another view. The tab is a control within the
    // card, so its click stops here — pointerdown too, since that is what
    // starts the card's own press handling.
    const pick = (hourly: boolean) => (e: Event) => {
      e.stopPropagation();
      this._showHourly = hourly;
    };
    const swallow = (e: Event) => e.stopPropagation();
    return html`
      <div class="forecast-tabs" @pointerdown=${swallow} @pointercancel=${swallow}>
        <button class="forecast-tab ${this._showHourly ? '' : 'active'}"
                @click=${pick(false)}>${tCard(this.locale, 'tab_daily')}</button>
        <button class="forecast-tab ${this._showHourly ? 'active' : ''}"
                @click=${pick(true)}>${tCard(this.locale, 'tab_hourly')}</button>
      </div>
    `;
  }

  private _renderDailyForecastSection(): TemplateResult {
    const mode = this._forecastMode;
    if (mode === 'none') return html``;

    const tabs = this._renderForecastTabs();
    // Hours only: no tabs, and the days are not drawn at all.
    if (mode === 'hourly' && this.hourlyForecast) {
      return this._renderHourlyForecastSection();
    }
    // Falling back rather than showing an empty frame: the tabs only appear
    // when there are hours to show, so this can only be reached mid-load.
    if (mode === 'both' && this._showHourly && this.hourlyForecast) {
      return html`${tabs}${this._renderHourlyForecastSection()}`;
    }
    const days = this._config.daily_forecast_layout !== 'vertical'
      ? this._renderHorizontalDailyForecastSection()
      : this._renderVerticalDailyForecastSection();
    return html`${tabs}${days}`;
  }

  protected render(): TemplateResult | void {
    const htmlCode: TemplateResult[] = [];

    //tjl added. Extend Hass to include "formatEntityState"
    this.hassExtended = this.hass as HassFormatEntityState;

    // the weather behind the card, if it is asked for
    this._fxPlan = this._effectsPlan();

    //tjl added/modified
    //  from: https://github.com/home-assistant/frontend/blob/dev/src/panels/lovelace/cards/hui-weather-forecast-card.ts
    const forecastData = getForecast(
   // WeatherObj.attributes,
      this._forecastEvent,
      this._stripForecastType
    );

    //tjl added/modified
    //  from: https://github.com/home-assistant/frontend/blob/dev/src/panels/lovelace/cards/hui-weather-forecast-card.ts
    // The slice has to allow for the day the card starts on. With
    // option_show_current_day off, the strip and the chart both begin at
    // tomorrow, so they need entries 1..days — trimming to `days` from index 0
    // throws away the last one they ask for, and the chart then stops a day
    // short of the strip. Reported in discussion #21 against an eight-day BOM
    // forecast: five columns, four points, and the points spread across the
    // full width rather than lining up under the columns.
    const forecastDays = this._config.daily_forecast_days
      ? this._config.daily_forecast_days : 5;
    const firstDay = this._config.option_show_current_day ? 0 : 1;
    // A twice-daily forecast has two entries to a date, so the days are counted by date: counting entries kept two and a
    // half days of five (#35). A daily forecast has one to a date and is cut as it always was.
    this.forecast1 =
      this._config.weather_entity && forecastData?.forecast?.length
        ? (this._stripForecastType === 'twice_daily'
          ? PlatinumWeatherCard._firstDates(forecastData.forecast, firstDay + forecastDays)
          : forecastData.forecast.slice(0, firstDay + forecastDays))
        : undefined;
  
    // An entity that is missing (deleted, renamed, not loaded yet) is a row at the top of the card, inside it: a box of Home Assistant's above the card
    // pushed the card out of its cell in the sections view, and one missing optional sensor left only the warning to be seen.
    const warnings = this._checkForErrors() ? [...this._error] : [];
    // a pack of icons that did not load: said in the same row, rather than icons that are invisible and no word (review of 2.7, finding 5)
    for (const pack of failedPacks()) warnings.push(tCard(this.locale, 'icons_not_loaded').replace('{file}', `icons-${pack}.js`));
    const configWarning = warnings.length ? this._showConfigWarning(warnings) : html``;

    const sections: TemplateResult[] = [];
    if (this._config.section_order !== undefined) {
      this._config.section_order.forEach(section => {
        switch (section) {
          case 'overview':
            sections.push(this._renderOverviewSection());
            break;
          case 'warnings':
            sections.push(this._renderWarningsSection());
            break;
          case 'extended':
            sections.push(this._renderExtendedSection());
            break;
          case 'slots':
            sections.push(this._renderSlotsSection());
            break;
          case 'daily_forecast':
            sections.push(this._renderDailyForecastSection());
            // The hourly view carries its own chart; showing the daily one
            // underneath it would be two charts of different things.
            const showingHours = this._forecastMode === 'hourly'
              || (this._forecastMode === 'both' && this._showHourly);
            if (!showingHours) sections.push(this._renderChartSection());
            break;

        }
      });
    }

    //tjl modify the ha-card below to match hui-weather-card (except keep class="card" to retain margins, etc). 
    //  from: https://github.com/home-assistant/frontend/blob/dev/src/panels/lovelace/cards/hui-weather-forecast-card.ts
    // In support of tap/hold/double_tap actions. 

    htmlCode.push(html`
      <style>
        ${this.styles}${this._fxPlan ? EFFECTS_CSS : ''}
      </style>
      <ha-card class="card${this._fxHost('card')}"
        tabindex=${ifDefined(
          hasAction(this._config.tap_action) ? "0" : undefined
        )}
        >${this._fxLayer('card')}<div class="content">
          ${configWarning}${sections}
        </div>
      </ha-card>
    `);
    return html`${htmlCode}`;
  }

  // ── Action handling ──────────────────────────────────────────────────────
  // click  → tap / double-tap (browser fires only on real tap, not on scroll)
  // pointerdown + 500ms → hold (timer fires before pointercancel on mobile)

  private _pHoldFired = false;
  private _pHoldTimer?: number;
  private _clickCount = 0;
  private _clickTimer?: number;

  private _onPointerDown(e: PointerEvent): void {
    // Only primary pointer (ignore multi-touch)
    if (!e.isPrimary) return;
    // A press that starts on a tappable reading belongs to that reading, not to the
    // card: its click handler calls stopPropagation, but pointerdown has already
    // travelled, so without this the card's hold action would still fire.
    // The listener is on the card's own element, so e.target has been retargeted to that
    // element by the time it gets here, and closest() could never find the reading the
    // press began on. composedPath() still starts at the real target, inside the card.
    const target = (e.composedPath?.()[0] ?? e.target) as HTMLElement | null;
    if (target?.closest?.('li.slot-tappable, .overview-tappable')) return;
    this._pHoldFired = false;
    clearTimeout(this._pHoldTimer);
    if (this.hass && this._config && hasAction(this._config?.hold_action)) {
      this._pHoldTimer = window.setTimeout(() => {
        this._pHoldFired = true;
        if (this.hass && this._config) handleAction(this, this.hass, this._config, 'hold');
      }, 500);
    }
  }

  private _onPointerCancel(): void {
    clearTimeout(this._pHoldTimer);
    this._pHoldFired = false;
  }

  private _onCardClick(): void {
    // Suppress click that follows a hold
    if (this._pHoldFired) { this._pHoldFired = false; return; }
    if (!this.hass || !this._config) return;

    if (hasAction(this._config?.double_tap_action)) {
      this._clickCount++;
      if (this._clickCount === 1) {
        this._clickTimer = window.setTimeout(() => {
          this._clickCount = 0;
          if (this.hass && this._config && hasAction(this._config?.tap_action))
            handleAction(this, this.hass, this._config, 'tap');
        }, 250);
      } else {
        clearTimeout(this._clickTimer);
        this._clickCount = 0;
        handleAction(this, this.hass, this._config, 'double_tap');
      }
    } else {
      if (hasAction(this._config?.tap_action)) handleAction(this, this.hass, this._config, 'tap');
    }
  }

  // slots - returns the value to be displyed in a specific current condition slot
  get slotL1(): TemplateResult {
    return this.slotValue('l1', this._config.slot_l1);
  }

  get slotL2(): TemplateResult {
    return this.slotValue('l2', this._config.slot_l2);
  }

  get slotL3(): TemplateResult {
    return this.slotValue('l3', this._config.slot_l3);
  }

  get slotL4(): TemplateResult {
    return this.slotValue('l4', this._config.slot_l4);
  }

  get slotL5(): TemplateResult {
    return this.slotValue('l5', this._config.slot_l5);
  }

  get slotL6(): TemplateResult {
    return this.slotValue('l6', this._config.slot_l6);
  }

  get slotL7(): TemplateResult {
    return this.slotValue('l7', this._config.slot_l7);
  }

  get slotL8(): TemplateResult {
    return this.slotValue('l8', this._config.slot_l8);
  }

  get slotR1(): TemplateResult {
    return this.slotValue('r1', this._config.slot_r1);
  }

  get slotR2(): TemplateResult {
    return this.slotValue('r2', this._config.slot_r2);
  }

  get slotR3(): TemplateResult {
    return this.slotValue('r3', this._config.slot_r3);
  }

  get slotR4(): TemplateResult {
    return this.slotValue('r4', this._config.slot_r4);
  }

  get slotR5(): TemplateResult {
    return this.slotValue('r5', this._config.slot_r5);
  }

  get slotR6(): TemplateResult {
    return this.slotValue('r6', this._config.slot_r6);
  }

  get slotR7(): TemplateResult {
    return this.slotValue('r7', this._config.slot_r7);
  }

  get slotR8(): TemplateResult {
    return this.slotValue('r8', this._config.slot_r8);
  }

  // Whether the entity of a setting is a source for a slot. An entity that the user set is one whatever it gives now (it may be unavailable for a minute, and a slot that comes and goes is worse than
  // a `---`). One that the card supplied from the weather entity, or a weather entity itself, is one if the attribute that the slot reads is there.
  private _hasEntitySource(key: string, attr: string): boolean {
    const entity = (this._config as any)[key] as string | undefined;
    if (!entity) return false;
    if (!this._impliedKeys.has(key) && !entity.startsWith('weather.')) return true;
    const value = this.hass?.states?.[entity]?.attributes?.[attr];
    return value !== undefined && value !== null && value !== '';
  }

  // Whether a default slot has anything to read. The sun and the moon hide themselves; the others are the ones that were drawn as `---`.
  private _defaultSlotHasSource(type: string): boolean {
    switch (type) {
      case 'forecast_max': return !!(this._config.entity_forecast_max || this._config.weather_entity);
      case 'forecast_min': return !!(this._config.entity_forecast_min || this._config.weather_entity);
      case 'wind': return this._hasEntitySource('entity_wind_speed', 'wind_speed') || this._hasEntitySource('entity_wind_bearing', 'wind_bearing');
      case 'pressure': return this._hasEntitySource('entity_pressure', 'pressure');
      case 'humidity': return this._hasEntitySource('entity_humidity', 'humidity');
      case 'uv_summary': return !!this._config.entity_uv_alert_summary;
      case 'popforecast': {
        const sensor = (e?: string) => !!e && !e.startsWith('weather.');
        if (sensor(this._config.entity_pop) || sensor(this._config.entity_pos)) return true;
        if (!this._config.entity_pop && !this._config.entity_pos && !this._config.weather_entity) return false;
        // the forecast comes a moment after the card: until it is here the slot is not taken away, and when it is here and gives neither a chance nor an amount it is
        if (this.forecast1 === undefined || this.forecast1.length === 0) return true;
        return this._firstDayProp('precipitation_probability') != null || this._firstDayProp('precipitation') != null;
      }
      default: return true;
    }
  }

  // Whether the slot at a position is drawn, for the size of the card.
  private _slotCounted(position: string): boolean {
    const value = (this._config as any)[`slot_${position}`] as string | undefined;
    if (value === 'remove') return false;
    if (value !== undefined) return true;
    const standing = SLOT_DEFAULTS[position];
    return standing !== undefined && standing !== 'remove' && this._defaultSlotHasSource(standing);
  }

  // slots - calculates the specific slot value
  slotValue(slot: string, value: string | undefined): TemplateResult {
    switch (value) {
      case 'pop': return this.slotPop;
      case 'popforecast': return this.slotPopForecast;
      case 'possible_today': return this.slotPos;
      case 'possible_tomorrow': return this.slotPossibleTomorrow;
      case 'rainfall': return this.slotRainfall;
      case 'rain_rate': return this.slotRainRate;
      case 'uv_index': return this.slotUvIndex;
      case 'pm25': return this._slotAir('pm25');
      case 'pm10': return this._slotAir('pm10');
      case 'humidity': return this.slotHumidity;
      case 'pressure': return this.slotPressure;
      case 'observed_max': return this.slotObservedMax;
      case 'observed_min': return this.slotObservedMin;
      case 'forecast_max': return this.slotForecastMax;
      case 'forecast_min': return this.slotForecastMin;
      case 'temp_next': return this.slotTempNext;
      case 'temp_following': return this.slotTempFollowing;
      case 'temp_maximums': return this.slotTempMaximums;
      case 'temp_minimums': return this.slotTempMinimums;
      case 'uv_summary': return this.slotUvSummary;
      case 'fire_danger': return this.slotFireDanger;
      case 'wind': return this.slotWind;
      case 'wind_gust': return this.slotWindGust;
      case 'wind_kt': return this.slotWindKt;
      case 'visibility': return this.slotVisibility;
      case 'sun_next': return this.slotSunNext;
      case 'sun_following': return this.slotSunFollowing;
      case 'moon': return this.slotMoon;
      case 'cloud_cover': return this.slotCloudCover;
      case 'custom1': return this.slotCustom1;
      case 'custom2': return this.slotCustom2;
      case 'custom3': return this.slotCustom3;
      case 'custom4': return this.slotCustom4;
      case 'empty': return this.slotEmpty;
      case 'remove': return this.slotRemove;
    }

    // If no value can be matched pass back a default for the slot, unless the card has nothing to read for it: a slot that nobody chose and that has no source is not drawn,
    // as the moon was not, and not a row of `---` that was never asked for. A slot that was chosen is drawn whatever it finds (the branch above).
    const standing = SLOT_DEFAULTS[slot];
    if (standing !== undefined) {
      if (standing !== 'remove' && !this._defaultSlotHasSource(standing)) return this.slotRemove;
      return this.slotValue(slot, standing);
    }
    return this.slotEmpty;
  }

  // getters that return the html for an individual slot
  get slotEmpty(): TemplateResult {
    return html`<li>&nbsp;</li>`;
  }

  get slotRemove(): TemplateResult {
    return html``;
  }

  // The figure of the first day of the forecast, for the slots of today. A daily forecast has one entry for a day, and it is the first, as it always was. A twice-daily one has two for a
  // date, a day and a night, and the first entry is a day or, in the evening, a night: the high of today is the day's temperature and the low is the night's, as the strip reads a day (#35).
  // A date that has only its night has no high, and its temperature is a low.
  private _firstDayProp(prop: string): any {
    const f = this.forecast1;
    if (f === undefined || f.length === 0) return undefined;
    if (this._stripForecastType !== 'twice_daily') return forecastValue(f[0] as unknown as Record<string, unknown>, prop);
    return this._getForecastPropFromWeather(f, new Date(f[0].datetime), prop);
  }

  // A number from a sensor state or a forecast, written with the decimal mark of the card's language and as many decimals as it came
  // with (#104): the precipitation was shown as the sensor gave it, "0.0" beside "7,3" in German, French or Bulgarian. Anything
  // that is no number ("---") is left as it is.
  private _localNumber(value: unknown, decimals?: number): string {
    const text = String(value ?? '').trim();
    const n = Number(text);
    if (text === '' || !isFinite(n)) return text;
    const d = decimals ?? Math.min((text.split('.')[1] ?? '').replace(/\D.*$/, '').length, 6);
    return n.toLocaleString(this.locale || navigator.language, { minimumFractionDigits: d, maximumFractionDigits: d });
  }

  get slotPopForecast(): TemplateResult {
    //tjl use new forecast subscribe method below
    const forecast_pop = this._firstDayProp('precipitation_probability');

    const pop = this._config.entity_pop && this.hass.states[this._config.entity_pop] !== undefined
      ? this._config.entity_pop.match('^weather.') === null
        ? percentOrDashes(this.hass.states[this._config.entity_pop].state)
        : percentOrDashes(forecast_pop)
      : "---";
    const pop_units = pop !== "---" ? html`<div class="slot-text unit">%</div>` : html``;

    const forecast_pos = this._firstDayProp('precipitation');

    const pos = this._config.entity_pos && this.hass.states[this._config.entity_pos] !== undefined
      ? this._config.entity_pos.match('^weather.') === null
        ? (this.hass.states[this._config.entity_pos].state === 'unknown' || this.hass.states[this._config.entity_pos].state === 'unavailable')
          ? '---'
          : this.hass.states[this._config.entity_pos].state
        : forecast_pos !== undefined ? forecast_pos : '---'
      : "---";
    const pos_units = pos !== "---" ? html`<div class="slot-text unit">${this._precipUnit(this._config.entity_pos)}</div>` : html``;
    return html`
      <li data-slot="popforecast">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:weather-rainy"></ha-icon>
          </div>
          <div class="slot-text pop-text">${pop}</div>${pop_units}<div class="slot-text">&nbsp;</div>
          <div class="slot-text pop-text-today">${this._localNumber(pos)}</div>${pos_units}
        </div>
      </li>
    `;
  }

  get slotPop(): TemplateResult {
    //tjl using new forecast subscribe method.
    const forecast_pop = this._firstDayProp('precipitation_probability');

    const pop = this._config.entity_pop && this.hass.states[this._config.entity_pop] !== undefined
      ? this._config.entity_pop.match('^weather.') === null
        ? percentOrDashes(this.hass.states[this._config.entity_pop].state)
        : percentOrDashes(forecast_pop)
      : "---";
    const pop_units = pop !== "---" ? html`<div class="slot-text unit">%</div>` : html``;
    return html`
      <li data-slot="pop">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:weather-rainy"></ha-icon>
          </div>
          <div class="slot-text pop-text">${pop}</div>${pop_units}<div class="slot-text"></div>
        </div>
      </li>
    `;
  }

  get slotPos(): TemplateResult {
    //tjl use new forecast subscribe method below
    const forecast_pos = this._firstDayProp('precipitation');

    const pos = this._config.entity_pos && this.hass.states[this._config.entity_pos] !== undefined
      ? this._config.entity_pos.match('^weather.') === null
        ? (this.hass.states[this._config.entity_pos].state === 'unknown' || this.hass.states[this._config.entity_pos].state === 'unavailable')
          ? '---'
          : this.hass.states[this._config.entity_pos].state
        : forecast_pos !== undefined
      //: this.hass.states[this._config.entity_pos].attributes.forecast[0].precipitation !== undefined
          ? forecast_pos
        //? this.hass.states[this._config.entity_pos].attributes.forecast[0].precipitation
          : '---'
      : "---";
    const units = pos !== "---" ? html`<div class="slot-text unit">${this._precipUnit(this._config.entity_pos)}</div>` : html``;
    return html`
      <li data-slot="possible_today">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:weather-rainy"></ha-icon>
          </div>${this.localeTextPosToday}&nbsp;<div class="slot-text possible_today-text">${this._localNumber(pos)}</div>${units}
        </div>
      </li>
    `;
  }

  get slotPossibleTomorrow(): TemplateResult {
    //tjl use new forecast subscribe method below
    const forecast_pos = this.forecast1 !== undefined && this.forecast1.length > 1 ? this.forecast1[1].precipitation : undefined;

    const pos = this._config.entity_possible_tomorrow && this.hass.states[this._config.entity_possible_tomorrow] !== undefined
      ? this._config.entity_possible_tomorrow.match('^weather.') === null
        ? this.hass.states[this._config.entity_possible_tomorrow].state
        : forecast_pos !== undefined
      //: this.hass.states[this._config.entity_possible_tomorrow].attributes.forecast[1].precipitation !== undefined
          ? forecast_pos
        //? this.hass.states[this._config.entity_possible_tomorrow].attributes.forecast[1].precipitation
          : '---'
      : "---";
    const units = pos !== "---" ? html`<div class="slot-text unit">${this._precipUnit(this._config.entity_possible_tomorrow)}</div>` : html``;
    return html`
      <li data-slot="possible_tomorrow">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:weather-rainy"></ha-icon>
          </div>${this.localeTextPosTomorrow}&nbsp;<div class="slot-text possible_tomorrow-text">${this._localNumber(pos)}</div>${units}
        </div>
      </li>
    `;
  }

  // How hard it is raining right now, as distinct from how much has fallen: the
  // rainfall slot totals millimetres, this one reports millimetres an hour.
  // A reading of particulates, its number coloured by the band of the European index (#42). Only a concentration in µg/m³ is banded: a sensor
  // in another unit, or none, such as the per-pollutant indices of WAQI, is shown as it comes, without a colour.
  private _airReading(p: Pollutant): { value: number; band: number | null; unit: string } | null {
    const entity = p === 'pm25' ? this._config.entity_pm25 : this._config.entity_pm10;
    const st = entity ? this.hass.states[entity] : undefined;
    const value = st ? Number(st.state) : NaN;
    if (!st || !isFinite(value) || st.state === '') return null;
    const unit = st.attributes?.unit_of_measurement;
    // a concentration in µg/m³, or in mg/m³ turned into it (review of 2.7, finding 8: 0.2 mg/m³ showed as 0 and gave no warning); anything else,
    // such as an index, as it comes and not banded
    const per = microgramsPer(unit);
    if (per !== null) return { value: value * per, band: airBand(p, value * per), unit: 'µg/m³' };
    return { value, band: null, unit: typeof unit === 'string' ? unit : '' };
  }

  // The mean of the last hour of readings of a sensor, in µg/m³, and its band: the bands of the European index are for hourly values, and one
  // reading of a cheap sensor over the line, a chimney or a gust, raised the warning and the next took it away (my review of 2.7).
  private _airHour(p: Pollutant): { value: number; band: number } | null {
    const entity = p === 'pm25' ? this._config.entity_pm25 : this._config.entity_pm10;
    const r = this._airReading(p);
    if (!entity || !r || r.band === null) return null;
    const cls = this.constructor as typeof PlatinumWeatherCard;
    const now = Date.now();
    let samples = cls._airSamples.get(entity) ?? [];
    const last = samples[samples.length - 1];
    if (!last || now - last.t >= 30_000) samples.push({ t: now, v: r.value });
    samples = samples.filter((x) => now - x.t <= 3_600_000);
    cls._airSamples.set(entity, samples);
    const mean = samples.reduce((a, x) => a + x.v, 0) / samples.length;
    return { value: mean, band: airBand(p, mean) };
  }

  private _slotAir(p: Pollutant): TemplateResult {
    const r = this._airReading(p);
    // whole micrograms by default: the decimals of a cheap sensor are noise
    const display = r === null ? '---'
      : r.value.toLocaleString(this.locale, this._config.option_air_decimals === true
        ? { minimumFractionDigits: 1, maximumFractionDigits: 1 } : { maximumFractionDigits: 0 });
    const style = r?.band != null ? `color:${AIR_COLOURS[r.band]};` : '';
    const title = r?.band != null ? tCard(this.locale, `air_${AIR_BANDS[r.band]}`) : '';
    return html`
      <li data-slot="${p}">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="${p === 'pm25' ? 'mdi:blur' : 'mdi:blur-radial'}"></ha-icon>
          </div>
          <div class="slot-text">${p === 'pm25' ? 'PM2.5' : 'PM10'}&nbsp;</div>
          <div class="slot-text air-text" style="${style}" title="${title}">${display}</div>
          ${r === null || !r.unit ? html`` : html`<div class="slot-text unit">${r.unit}</div>`}
        </div>
      </li>
    `;
  }

  // The humidity as a number, from a sensor or a weather entity, for the warning about the air: null when there is none
  private get _humidityPercent(): number | null {
    const entity = this._config.entity_humidity;
    const st = entity ? this.hass.states[entity] : undefined;
    if (!entity || !st) return null;
    const v = Number(entity.startsWith('weather.') ? st.attributes?.humidity : st.state);
    return isFinite(v) ? v : null;
  }

  // A row in the warnings when PM2.5 or PM10 is poor or worse by the European index (#42), the worse of the two, orange for poor and red
  // beyond. Cheap sensors (an SDS011 and the like) read the droplets of fog as dust, so above 90% humidity the row says it may be fog.
  private _renderAirWarning(): TemplateResult {
    if (this._config.option_air_warning === false) return html``;
    const readings = (['pm25', 'pm10'] as Pollutant[]).map((p) => ({ p, r: this._airHour(p) }))
      .filter((x) => x.r !== null && x.r.band >= POOR) as { p: Pollutant; r: { value: number; band: number } }[];
    if (!readings.length) return html``;
    const worst = readings.reduce((a, b) => (b.r.band > a.r.band ? b : a));
    const levelNum = worst.r.band === POOR ? '3' : '4';
    const colour = levelNum === '4' ? '#f44336' : '#ff9800';
    const tintRgb = levelNum === '4' ? '244, 67, 54' : '255, 152, 0';
    const tintAlpha = levelNum === '4' ? '0.34' : '0.24';
    const levelClass = levelNum === '4' ? 'warning-row level-red' : 'warning-row level-orange';
    const fog = (this._humidityPercent ?? 0) > 90 ? ` · ${tCard(this.locale, 'air_fog')}` : '';
    const name = worst.p === 'pm25' ? 'PM2.5' : 'PM10';
    const headline = `${tCard(this.locale, 'air_quality')}: ${tCard(this.locale, `air_${AIR_BANDS[worst.r.band]}`)} · ${name} ${Math.round(worst.r.value)} µg/m³${fog}`;
    if (this._warningStyle === 'classic') {
      return html`
        <div class="${levelClass} air-warning" style="border-left-color: ${colour}; background: rgba(${tintRgb}, ${tintAlpha});">
          <ha-icon class="warning-icon" style="color: ${colour};" icon="mdi:blur"></ha-icon>
          <div class="warning-text">${headline}</div>
        </div>
      `;
    }
    return html`
      <div class="${levelClass} soft air-warning" style="--sev: ${colour};">
        <ha-icon class="warning-icon" icon="mdi:blur"></ha-icon>
        <div class="warning-text">${headline}</div>
      </div>
    `;
  }

  get slotRainRate(): TemplateResult {
    const rate = this.measuredRainRate;
    const display = rate === null ? '---'
      : rate.toLocaleString(this.locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    // Always a rain icon, including at zero: a plain cloud says nothing about
    // rain, which is the one thing this slot is for. The bands are the standard
    // meteorological ones — light below 2.5 mm/h, moderate to 10, heavy to 50,
    // violent above — and the colour deepens with them.
    const icon = rate === null || rate === 0 ? 'mdi:water-outline'
      : rate < 2.5 ? 'mdi:weather-rainy'
      : rate < 10 ? 'mdi:weather-pouring'
      : 'mdi:weather-hail';
    const colour = rate === null || rate === 0 ? ''
      : rate < 2.5 ? '#4fc3f7'
      : rate < 10 ? '#29b6f6'
      : rate < 50 ? '#0288d1'
      : '#01579b';
    const rateStyle = colour ? `color:${colour};` : '';
    return html`
      <li data-slot="rain_rate">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="${icon}" style="${rateStyle}"></ha-icon>
          </div>
          <div class="slot-text">${tCard(this.locale, this.compact ? 'rain_rate_compact' : 'rain_rate')}&nbsp;</div>
          <div class="slot-text rain-rate-text" style="${rateStyle}">${display}</div>
          ${rate === null ? html`` : html`<div class="slot-text unit">mm/h</div>`}
        </div>
      </li>
    `;
  }

  // The UV index as a measured number, coloured by the WHO exposure bands. The
  // existing uv_summary slot shows a provider's wording; this shows the reading.
  get slotUvIndex(): TemplateResult {
    const entity = this._config.entity_uv_index;
    const stateObj = entity ? this.hass.states[entity] : undefined;
    // a weather entity keeps it in an attribute; a sensor is its state
    const fromWeather = !!entity && entity.match('^weather.') !== null;
    const raw = stateObj ? Number(fromWeather ? stateObj.attributes?.uv_index : stateObj.state) : NaN;
    const usable = stateObj !== undefined && (fromWeather || (stateObj.state !== 'unknown'
      && stateObj.state !== 'unavailable')) && isFinite(raw);
    const display = usable ? String(Math.round(raw)) : '---';
    const colour = !usable ? ''
      : raw < 3 ? '#4caf50'
      : raw < 6 ? '#ffc107'
      : raw < 8 ? '#ff9800'
      : raw < 11 ? '#f44336'
      : '#9c27b0';
    const style = colour ? `color:${colour};` : '';
    return html`
      <li data-slot="uv_index">
        <div class="slot">
          <div class="slot-icon">
            <!-- the number carries the colour of the band; the icon is the colour of the other icons -->
            <ha-icon icon="mdi:weather-sunny-alert"></ha-icon>
          </div>
          <div class="slot-text">${tCard(this.locale, this.compact ? 'uv_index_compact' : 'uv_index')}&nbsp;</div>
          <div class="slot-text uv-index-text" style="${style}">${display}</div>
        </div>
      </li>
    `;
  }

  get slotRainfall(): TemplateResult {
    const rainfall = this.currentRainfall;
    const units = rainfall !== "---" ? html`<div class="slot-text unit"></span>${this._precipUnit(this._config.entity_rainfall)}</div>` : html``;
    return html`
      <li data-slot="rainfall">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:weather-rainy"></ha-icon>
          </div>
          <div class="slot-text rainfall-text">${rainfall}</div>${units}
        </div>
      </li>
    `;
  }

  get slotHumidity(): TemplateResult {
    const humidity = this.currentHumidity;
    const units = humidity !== '---' ? html`<div class="slot-text unit">%</div>` : html``;
    return html`
      <li data-slot="humidity">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:water-percent"></ha-icon>
          </div>
          <div class="slot-text humidity-text">${humidity}</div>${units}
        </div>
      </li>`;
  }

  // Pressure trend from an optional derivative/trend sensor:
  // numeric state → sign decides rising/steady/falling (|x| <= 0.05 ≈ steady);
  // text states 'rising'/'steady'/'falling' (and up/down, rising_quickly/falling_quickly) also accepted
  // The numeric state of entity_pressure_trend in hPa per hour, in whatever unit its sensor gives (hPa/h, inHg/h, mmHg/h, Pa/min,
  // hPa/3h...; no unit is hPa/h, as before), or null when it is no number (a trend in words, unknown). Read as hPa/h whatever its unit,
  // -0.06 inHg/h (about -2 hPa/h, falling fast) was steady.
  private get _trendHpaPerHourRaw(): number | null {
    const entity = this._config.entity_pressure_trend;
    if (!entity || !this.hass.states[entity]) return null;
    const value = PlatinumWeatherCard._number(this.hass.states[entity].state);
    if (value === null) return null;
    const unit = String(this.hass.states[entity].attributes?.unit_of_measurement ?? '').replace(/\s/g, '');
    const m = unit.match(/^(.*)\/(\d*(?:\.\d+)?)(h|hr|hour|min|s)$/i);
    if (!m) return value;
    const per = m[2] === '' ? 1 : Number(m[2]);
    const hours = (/^min$/i.test(m[3]) ? per / 60 : /^s$/i.test(m[3]) ? per / 3600 : per);
    if (!(hours > 0)) return value;
    return pressureToHpa(value, m[1]) / hours;
  }

  // A trend in words, as a sensor with device_class enum gives it (rising_quickly, rising, steady, falling, falling_quickly; up, down
  // and the like too), in hPa per hour. The figures follow the classes such a sensor sorts the change over three hours into, the WMO
  // convention for the barometric tendency as the pws_wunderground integration applies it: steady under 0.5 hPa, rising or falling
  // from 0.5 to 2.0, quickly from 2.0 up. Per hour that is 0.17 and 0.67, so a plain rise or fall is 0.4 hPa/h, the middle of its
  // class, and a quick one is 1.0. Null when the state is not one of these words.
  private get _trendWordHpaPerHour(): number | null {
    const entity = this._config.entity_pressure_trend;
    if (!entity || !this.hass.states[entity]) return null;
    const s = String(this.hass.states[entity].state).toLowerCase().trim().replace(/[\s-]+/g, '_');
    if (['rising_quickly', 'rising_rapidly', 'rising_fast'].includes(s)) return 1.0;
    if (['falling_quickly', 'falling_rapidly', 'falling_fast'].includes(s)) return -1.0;
    if (['rising', 'up', 'increasing'].includes(s)) return 0.4;
    if (['falling', 'down', 'decreasing'].includes(s)) return -0.4;
    if (['steady', 'stable'].includes(s)) return 0;
    return null;
  }

  // The trend of entity_pressure_trend in hPa per hour, as both local forecasts read it: the number in the unit of its sensor, or a
  // trend in words. Zambretti and Sager take it from here and nowhere else, so that one cannot learn a state the other does not know
  // (Sager took only a number, and with a trend in words saw a steady barometer). Null without either.
  private get _trendHpaPerHour(): number | null {
    return this._trendHpaPerHourRaw ?? this._trendWordHpaPerHour;
  }

  get pressureTrend(): 'rising' | 'steady' | 'falling' | null {
    const entity = this._config.entity_pressure_trend;
    if (!entity || !this.hass.states[entity]) return null;
    const n = this._trendHpaPerHourRaw ?? NaN;
    if (!isNaN(n)) {
      if (n > 0.05) return 'rising';
      if (n < -0.05) return 'falling';
      return 'steady';
    }
    const word = this._trendWordHpaPerHour;
    if (word === null) return null;
    return word > 0 ? 'rising' : word < 0 ? 'falling' : 'steady';
  }

  // A number from a state or an attribute, or null. Number(null) and Number('') are 0, which is not "not a number": a weather entity that
  // gives its pressure as null (Home Assistant writes None so) was a pressure of 0 hPa.
  private static _number(raw: unknown): number | null {
    if (raw === null || raw === undefined || (typeof raw === 'string' && raw.trim() === '')) return null;
    const value = Number(raw);
    return isFinite(value) ? value : null;
  }

  // The pressure of entity_pressure in hPa, as the station reads it (no correction for the altitude), or null.
  private get _stationPressureHpa(): number | null {
    const entity = this._config.entity_pressure;
    if (!entity || !this.hass.states[entity]) return null;
    const stateObj = this.hass.states[entity];
    const fromWeather = entity.match('^weather.') !== null;
    const value = PlatinumWeatherCard._number(fromWeather ? stateObj.attributes.pressure : stateObj.state);
    if (value === null) return null;
    const uom = this._config.pressure_units
      ? this._config.pressure_units
      : fromWeather ? stateObj.attributes.pressure_unit : stateObj.attributes.unit_of_measurement;
    return pressureToHpa(value, uom);
  }

  // The pressure that Zambretti reads: the station's, at sea level when an altitude is set (skip the altitude when the sensor already
  // reports relative pressure). The same as Sager's: both judge the same barometer at the same temperature.
  private get _zambrettiPressureHpa(): number | null {
    return this._forecastPressureHpa;
  }

  // Sea-level pressure in hPa, with the station-altitude correction applied when
  // configured. Shared so both forecast algorithms judge the same barometer.
  private get _forecastPressureHpa(): number | null {
    let pressure = this._stationPressureHpa;
    if (pressure === null) return null;
    const altitude = Number(this._config.option_forecast_altitude);
    if (isFinite(altitude) && altitude > 0) {
      pressure = seaLevelPressure(pressure, altitude, this._temperatureC ?? 15);
    }
    return pressure;
  }

  // Pressure change in hPa per hour, with the atmospheric tide removed.
  private get pressureTrendHpaPerHour(): number | null {
    const raw = this._trendHpaPerHour;
    if (raw === null) return null;
    const lat = this.hass.config?.latitude;
    const lon = this.hass.config?.longitude;
    if (lat === undefined || lon === undefined) return raw;
    const window = Number(this._config.option_trend_window_hours);
    return raw - tidalTrendHpaPerHour(new Date(), lat, lon,
      isNaN(window) || window <= 0 ? 3 : window);
  }

  // Sager takes the same barometer as Zambretti but also the sky and the way the
  // wind has turned, which is why it can call an overcast morning cloudy where a
  // purely barometric method calls it fine.
  //
  // It needs the wind bearing from six hours ago, which a frontend cannot
  // remember across a page reload — hence the explicit entity. Without it the
  // card falls back to Zambretti rather than guessing.
  get sagerForecastText(): string | null {
    if (this._config.option_forecast_algorithm !== 'sager') return null;

    const pressure = this._forecastPressureHpa;
    if (pressure === null) return null;

    // The six-hour bearing sharpens one branch — a backing wind under a falling
    // barometer is a front arriving — but the other five inputs stand on their
    // own. Refusing to run without it would throw away the sky measurement,
    // which is the reason to choose Sager in the first place.
    const sixHourEntity = this._config.entity_wind_bearing_6h;
    const sixHourState = sixHourEntity ? this.hass.states[sixHourEntity] : undefined;
    const sixHourBearing = sixHourState
      && sixHourState.state !== 'unknown' && sixHourState.state !== 'unavailable'
      ? Number(sixHourState.state) : NaN;

    const bearingEntity = this._config.entity_wind_bearing;
    const bearingState = bearingEntity ? this.hass.states[bearingEntity] : undefined;
    const bearing = bearingState
      && bearingState.state !== 'unknown' && bearingState.state !== 'unavailable'
      ? Number(bearingState.state) : NaN;

    const result = sagerForecast({
      pressureHpa: pressure,
      trendHpaPerHour: this.pressureTrendHpaPerHour ?? 0,
      windBearingDeg: isFinite(bearing) ? bearing : null,
      windBearingSixHoursAgoDeg: isFinite(sixHourBearing) ? sixHourBearing : null,
      cloudCover: this.forecastCloudFraction,
      rainRateMmH: this.forecastRainRate,
      northernHemisphere: (this.hass.config?.latitude ?? 0) >= 0,
    });
    if (result === null) return null;

    // Sager's phrases are terse — 'Fair' where Zambretti manages a sentence — so
    // the card fills them out with what it has actually measured. The sky is
    // named rather than left implicit, since a forecast of fair weather reads
    // very differently under a clear sky and under a covered one.
    let text = tSager(this.locale, result.weather);
    if (text && !/[.!?]$/.test(text)) text += '.';
    // the forecast is the line in large type; the sky, the wind and the temperature follow it in smaller type (_forecastSplit)
    const main = text;

    // The sky goes in a sentence of its own rather than trailing the forecast:
    // several of Sager's phrases already end in a temperature clause, and
    // 'cooler under overcast' reads as one muddled thought.
    const cloud = this.forecastCloudFraction;
    if (cloud !== null) {
      const sky = tSager(this.locale, cloud < 0.25 ? 'sky_clear'
        : cloud < 0.50 ? 'sky_partly'
        : cloud < 0.85 ? 'sky_cloudy'
        : 'sky_overcast');
      if (sky) text += ` ${sky}.`;
    }

    if (this._config.option_local_forecast_verbose === true) {
      // Only worth their line when they say something: 'no important change' is
      // Sager's commonest outcome for both wind and temperature.
      if (result.windChange !== 'U') {
        const wind = tSager(this.locale, `wind_${result.windChange}`);
        if (wind) text += ` ${tSager(this.locale, 'wind_label')} ${wind.toLowerCase()}.`;
      }
      // Several forecasts already carry the tendency in their own wording
      // ('Precipitation and warmer'), so repeating it would be clumsy.
      const alreadySaid = /[A-Z]?(warmer|cooler)/i.test(tSager('en', result.weather));
      if (result.temperature !== 'steady' && !alreadySaid) {
        const temp = tSager(this.locale, `temp_${result.temperature}`);
        if (temp) text += ` ${tSager(this.locale, 'temp_label')} ${temp.toLowerCase()}.`;
      }
    }
    this._forecastSplit = { main, details: text.slice(main.length).trim() };
    return text;
  }

  // Local Zambretti nowcast computed from entity_pressure (+trend, +wind bearing).
  // Returns the localized one-line forecast text, or null when inputs are unusable.
  get localForecastText(): string | null {
    const entity = this._config.entity_pressure;
    if (this._config.option_local_forecast !== true || !entity || !this.hass.states[entity]) return null;
    const pressure = this._zambrettiPressureHpa;
    if (pressure === null) return null;
    // Trend in hPa/h: a numeric derivative sensor, or a trend in words (±0.4, or ±1.0 when quick); steady without either
    const trend = this._trendHpaPerHour ?? 0.0;
    const north = (this.hass.config?.latitude ?? 42) >= 0;
    const month = new Date().getMonth() + 1;
    // Wind direction only counts when it is both strong enough and steady enough.
    // A vane in light air wanders across the whole compass — professional stations
    // report VRB for exactly this reason, and aviation reports state a range
    // (e.g. "08009KT 040V120": an 80° spread at 9 knots) rather than a direction.
    // Zambretti applies up to ±8.35 hPa from the bearing, so a wandering reading
    // can move the forecast several categories on its own.
    const windDeg = this.forecastWindBearing;
    // Remove the semidiurnal atmospheric tide before judging the trend: it can
    // reach 0.32 hPa/h on its own at mid latitudes, which would otherwise make
    // the forecast deteriorate every afternoon and recover every morning.
    const lat = this.hass.config?.latitude;
    const lon = this.hass.config?.longitude;
    // The correction must be averaged over the same window the trend sensor uses;
    // at three hours versus one the two differ by up to 0.16 hPa/h, over half the
    // threshold for calling the pressure falling. A Derivative helper's window is
    // not exposed on the entity, so it has to be configured here.
    const trendWindow = Number(this._config.option_trend_window_hours);
    const synopticTrend = (lat !== undefined && lon !== undefined)
      ? trend - tidalTrendHpaPerHour(new Date(), lat, lon, isNaN(trendWindow) || trendWindow <= 0 ? 3 : trendWindow)
      : trend;
    // Trend hysteresis for the letter only: enter rising/falling at ±0.30 hPa/h
    // (≈0.9 hPa over three hours, the scale the original algorithm was built
    // around), drop back to steady at ±0.20, so the forecast phrase does not flap.
    let cat = this._zamTrendCat;
    if (synopticTrend >= 0.30) cat = 'rising';
    else if (synopticTrend <= -0.30) cat = 'falling';
    else if (cat === 'rising' && synopticTrend < 0.20) cat = 'steady';
    else if (cat === 'falling' && synopticTrend > -0.20) cat = 'steady';
    this._zamTrendCat = cat;
    const letter = zambrettiLetter(pressure, month, windDeg, cat === 'rising' ? 0.2 : cat === 'falling' ? -0.2 : 0.0, north);
    if (letter === null) return null;
    // Debounce the letter only: a changed forecast phrase must persist for 5
    // minutes before it replaces the shown one.
    const now = Date.now();
    if (this._zamShownKey === null || letter === this._zamShownKey) {
      this._zamShownKey = letter;
      this._zamCandidateKey = null;
    } else if (letter !== this._zamCandidateKey) {
      this._zamCandidateKey = letter;
      this._zamCandidateTs = now;
    } else if (now - this._zamCandidateTs >= 300000) {
      this._zamShownKey = letter;
      this._zamCandidateKey = null;
    }
    if (this._config.option_local_forecast_verbose === true) {
      const text = tZambretti(this.locale, this._zamShownKey, true);
      // The tendency clause is read live from the same source as the pressure
      // slot's arrow, so the two can never contradict each other on screen.
      const shownCat = this.pressureTrend;
      const tendency = shownCat ? tZambretti(this.locale, shownCat, true) : '';
      this._forecastSplit = { main: text, details: tendency };
      return tendency ? `${text} ${tendency}` : text;
    }
    const short = tZambretti(this.locale, this._zamShownKey);
    this._forecastSplit = { main: short, details: '' };
    return short;
  }

  // Wind bearing for the local forecast: the current bearing in degrees, or null
  // when the wind is too light or too variable for the direction to mean anything.
  get forecastWindBearing(): number | null {
    const deg = this.windBearingDegrees;
    if (deg === null) return null;
    const speedEntity = this._config.entity_wind_speed;
    if (speedEntity && this.hass.states[speedEntity]) {
      const kmh = windSpeedToKmh(
        Number(this.hass.states[speedEntity].state),
        this.hass.states[speedEntity].attributes.unit_of_measurement,
      );
      if (!isNaN(kmh) && kmh < 8.0) return null;
    }
    // Steadiness over the last 15 minutes: R is the circular concentration of the
    // samples, 1 = all pointing the same way, 0 = scattered around the compass.
    const now = Date.now();
    this._windSamples.push({ t: now, deg });
    this._windSamples = this._windSamples.filter((x) => now - x.t <= 900000);
    if (this._windSamples.length >= 6) {
      let sx = 0, cx = 0;
      for (const x of this._windSamples) {
        sx += Math.sin((x.deg * Math.PI) / 180);
        cx += Math.cos((x.deg * Math.PI) / 180);
      }
      const R = Math.hypot(sx, cx) / this._windSamples.length;
      if (R < 0.7) return null;
    }
    return deg;
  }

  // Which entity a slot's tap should open in the more-info dialog. Returns null
  // for slots that should not be clickable: unconfigured, unavailable, weather
  // domain entities (their dialog shows a forecast, not the sensor history), or
  // when the feature is disabled.
  private _slotTapEntity(slot: string): string | null {
    if (this._config.option_slot_tap_more_info === false) return null;
    const c = this._config;
    const map: Record<string, string | undefined> = {
      pop: c.entity_pop, popforecast: c.entity_pop, possible_today: c.entity_pos,
      possible_tomorrow: c.entity_possible_tomorrow, rainfall: c.entity_rainfall,
      humidity: c.entity_humidity, pressure: c.entity_pressure,
      observed_max: c.entity_observed_max, observed_min: c.entity_observed_min,
      forecast_max: c.entity_forecast_max, forecast_min: c.entity_forecast_min,
      temp_next: c.entity_temp_next, temp_following: c.entity_temp_following,
      temp_maximums: c.entity_forecast_max, temp_minimums: c.entity_forecast_min,
      uv_summary: c.entity_uv_alert_summary, fire_danger: c.entity_fire_danger,
      wind: c.entity_wind_speed, wind_gust: c.entity_wind_gust, wind_kt: c.entity_wind_speed_kt,
      visibility: c.entity_visibility, moon: c.entity_moon, pm25: c.entity_pm25, pm10: c.entity_pm10,
      custom1: c.custom1_value, custom2: c.custom2_value, custom3: c.custom3_value, custom4: c.custom4_value,
    };
    const entity = map[slot];
    if (!entity || !this.hass.states[entity] || entity.startsWith('weather.')) return null;
    return entity;
  }

  // Which entity the big current-temperature / apparent-temperature readings open.
  // Same rules as the slots: real sensor only, weather-domain entities stay inert
  // (their dialog shows a forecast, not this reading's history).
  private _overviewTapEntity(which: 'temperature' | 'apparent'): string | null {
    if (this._config.option_slot_tap_more_info === false) return null;
    const entity = which === 'temperature'
      ? this._config.entity_temperature
      : this._config.entity_apparent_temp;
    if (!entity || !this.hass.states[entity] || entity.startsWith('weather.')) return null;
    return entity;
  }

  private _overviewClick(ev: Event): void {
    const el = (ev.currentTarget as HTMLElement);
    const which = el.dataset.overview as 'temperature' | 'apparent' | undefined;
    if (!which) return;
    const entity = this._overviewTapEntity(which);
    if (entity === null) return;
    ev.stopPropagation();
    fireEvent(this, 'hass-more-info', { entityId: entity });
  }

  private _slotClick(ev: Event): void {
    const li = (ev.target as HTMLElement).closest('li[data-slot]') as HTMLElement | null;
    if (!li || !li.dataset.slot) return;
    const entity = this._slotTapEntity(li.dataset.slot);
    if (entity === null) return;
    ev.stopPropagation();
    fireEvent(this, 'hass-more-info', { entityId: entity });
  }

  get slotPressure(): TemplateResult {
    const pressure = this.currentPressure;
    const units = pressure !== "---" ? html`<div class="slot-text unit">${this._config.pressure_units ? this._config.pressure_units : this.getUOM('air_pressure')}</div>` : html``;
    const trend = this.pressureTrend;
    const trendIcon = trend === null ? html`` : html`<div class="slot-text pressure-trend"><ha-icon
      icon="${trend === 'rising' ? 'mdi:arrow-top-right-thin' : trend === 'falling' ? 'mdi:arrow-bottom-right-thin' : 'mdi:arrow-right-thin'}"
      style="--mdc-icon-size: 16px; color: ${trend === 'rising' ? 'var(--label-badge-green, #4caf50)' : trend === 'falling' ? 'var(--label-badge-red, #f44336)' : 'var(--secondary-text-color)'};"></ha-icon></div>`;
    return html`
      <li data-slot="pressure">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:gauge"></ha-icon>
          </div>
          <div class="slot-text pressure-text">${this.currentPressure}</div>${units}${trendIcon}
        </div>
      </li>
    `;
  }

  get slotObservedMax(): TemplateResult {
    const digits = this._config.option_today_temperature_decimals === true ? 1 : 0;
    const temp = this._config.entity_observed_max && this.hass.states[this._config.entity_observed_max] !== undefined && this.hass.states[this._config.entity_observed_max].state !== 'unknown' && this.hass.states[this._config.entity_observed_max].state !== 'unavailable' ? (Number(this.hass.states[this._config.entity_observed_max].state)).toLocaleString(this.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits }) : "---";
    const units = temp !== "---" ? html`<div class="unit-temp-small">${this.getUOM('temperature')}</div>` : html``;
    return html`
      <li data-slot="observed_max">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:thermometer-high"></ha-icon>
          </div>
          <div class="slot-text">${this.localeTextObservedMax}&nbsp;</div>
          <div class="slot-text observed-max-text">${temp}</div>${units}
        </div>
      </li>
    `;
  }

  get slotObservedMin(): TemplateResult {
    const digits = this._config.option_today_temperature_decimals === true ? 1 : 0;
    const temp = this._config.entity_observed_min && this.hass.states[this._config.entity_observed_min] !== undefined && this.hass.states[this._config.entity_observed_min].state !== 'unknown' && this.hass.states[this._config.entity_observed_min].state !== 'unavailable' ? (Number(this.hass.states[this._config.entity_observed_min].state)).toLocaleString(this.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits }) : "---";
    const units = temp !== "---" ? html`<div class="unit-temp-small">${this.getUOM('temperature')}</div>` : html``;
    return html`
      <li data-slot="observed_min">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:thermometer-low"></ha-icon>
          </div>
          <div class="slot-text">${this.localeTextObservedMin}&nbsp;</div>
          <div class="slot-text observed-min-text">${temp}</div>${units}
        </div>
      </li>
    `;
  }

  // Today's forecast high or low, as the slots show it: the state of a sensor, or, when the key is a weather entity, today's figure of
  // its forecast. The four slots that show it (forecast_max, forecast_min, temp_maximums, temp_minimums) take it from here, so that none
  // of them reads the state of a weather entity, which is a condition ("sunny") and not a number.
  // `whole` drops the decimals whatever option_today_temperature_decimals says:
  // the brackets of temp_maximums and temp_minimums give a forecast to the degree.
  private _todayForecastTemp(key: 'entity_forecast_max' | 'entity_forecast_min', whole = false): string {
    const entity = this._config[key];
    const stateObj = entity ? this.hass.states[entity] : undefined;
    if (!entity || stateObj === undefined) return '---';
    const raw = entity.match('^weather.') === null
      ? stateObj.state
      : this._firstDayProp(key === 'entity_forecast_max' ? 'temperature' : 'templow');
    if (raw === undefined || raw === null || raw === '' || !Number.isFinite(Number(raw))) return '---';
    const digits = !whole && this._config.option_today_temperature_decimals === true ? 1 : 0;
    return Number(raw).toLocaleString(this.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  }

  get slotForecastMax(): TemplateResult {
    const temp = this._todayForecastTemp('entity_forecast_max');
    const units = temp !== "---" ? html`<div class="unit-temp-small">${this.getUOM('temperature')}</div>` : html``;
    return html`
      <li data-slot="forecast_max">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:thermometer-high"></ha-icon>
          </div>
          <div class="slot-text">${this.localeTextForecastMax}&nbsp;</div>
          <div class="slot-text forecast-max-text">${temp}</div>${units}
        </div>
      </li>
    `;
  }

  get slotForecastMin(): TemplateResult {
    const temp = this._todayForecastTemp('entity_forecast_min');
    const units = temp !== "---" ? html`<div class="unit-temp-small">${this.getUOM('temperature')}</div>` : html``;
    return html`
      <li data-slot="forecast_min">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:thermometer-low"></ha-icon>
          </div>
          <div class="slot-text">${this.localeTextForecastMin}&nbsp;</div>
          <div class="slot-text forecast-min-text">${temp}</div>${units}
        </div>
      </li>
    `;
  }

  get slotTempNext(): TemplateResult {
    const digits = this._config.option_today_temperature_decimals === true ? 1 : 0;
    const icon = this._config.entity_temp_next_label && this.hass.states[this._config.entity_temp_next_label] !== undefined ? this.hass.states[this._config.entity_temp_next_label].state.toLowerCase().includes("min") || this.hass.states[this._config.entity_temp_next_label].state.toLowerCase().includes("low") ? "mdi:thermometer-low" : "mdi:thermometer-high" : "mdi:help-box";
    const temp = this._config.entity_temp_next && this.hass.states[this._config.entity_temp_next] !== undefined ? (Number(this.hass.states[this._config.entity_temp_next].state)).toLocaleString(this.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits }) : "---";
    const label = this._config.entity_temp_next_label && this.hass.states[this._config.entity_temp_next_label] !== undefined ? this.hass.states[this._config.entity_temp_next_label].state : "";
    const units = temp !== "---" ? html`<div class="slot-text unit-temp-small">${this.getUOM('temperature')}</div>` : html``;
    return html`
      <li data-slot="temp_next">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="${icon}"></ha-icon>
          </div>
          <div class="slot-text temp-next-text">${label} ${temp}</div>
          ${units}
        </div>
      </li>
    `;
  }

  get slotTempFollowing(): TemplateResult {
    const digits = this._config.option_today_temperature_decimals === true ? 1 : 0;
    const icon = this._config.entity_temp_following_label && this.hass.states[this._config.entity_temp_following_label] !== undefined ? this.hass.states[this._config.entity_temp_following_label].state.toLowerCase().includes("min") || this.hass.states[this._config.entity_temp_following_label].state.toLowerCase().includes("low") ? "mdi:thermometer-low" : "mdi:thermometer-high" : "mdi:help-box";
    const temp = this._config.entity_temp_following && this.hass.states[this._config.entity_temp_following] !== undefined ? (Number(this.hass.states[this._config.entity_temp_following].state)).toLocaleString(this.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits }) : "---";
    const label = this._config.entity_temp_following_label && this.hass.states[this._config.entity_temp_following_label] !== undefined ? this.hass.states[this._config.entity_temp_following_label].state : "";
    const units = temp !== "---" ? html`<div class="slot-text unit-temp-small">${this.getUOM('temperature')}</div>` : html``;
    return html`
      <li data-slot="temp_following">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="${icon}"></ha-icon>
          </div>
          <div class="slot-text temp-following-text">${label} ${temp}</div>
          ${units}
        </div>
      </li>
    `;
  }

  // "Max 18°C (20°)": the measured figure with its unit, then today's forecast in
  // brackets, smaller and paler. Half a card is about 160 px wide, and the long
  // form ("Obs Max 18°C (Fore 20°C)") ran under the slot beside it in most
  // languages. What the two figures are is in the tooltip.
  private _slotTempExtreme(kind: 'max' | 'min'): TemplateResult {
    const digits = this._config.option_today_temperature_decimals === true ? 1 : 0;
    const entity = kind === 'max' ? this._config.entity_observed_max : this._config.entity_observed_min;
    const stateObj = entity ? this.hass.states[entity] : undefined;
    const observed = stateObj === undefined || stateObj.state === '' ? NaN : Number(stateObj.state);
    const temp_obs = Number.isFinite(observed)
      ? observed.toLocaleString(this.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits })
      : "---";
    const temp_for = this._todayForecastTemp(kind === 'max' ? 'entity_forecast_max' : 'entity_forecast_min', true);
    const units = temp_obs !== "---" ? html`<div class="unit-temp-small">${this.getUOM('temperature')}</div>` : html``;
    const degree = temp_for !== "---" ? '°' : '';
    return html`
      <li data-slot="temp_${kind}imums" title=${tCard(this.locale, `temp_${kind}_hint`)}>
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon=${kind === 'max' ? 'mdi:thermometer-high' : 'mdi:thermometer-low'}></ha-icon>
          </div>
          <div class="slot-text">${tCard(this.locale, `temp_${kind}_short`)}&nbsp;</div>
          <div class="slot-text observed-${kind}-text">${temp_obs}</div>${units}
          <div class="slot-text trim slot-forecast">&nbsp;(<span class="forecast-${kind}-text">${temp_for}</span>${degree})</div>
        </div>
      </li>
    `;
  }

  get slotTempMaximums(): TemplateResult {
    return this._slotTempExtreme('max');
  }

  get slotTempMinimums(): TemplateResult {
    return this._slotTempExtreme('min');
  }

  get slotUvSummary(): TemplateResult {
    const uv = this._config.entity_uv_alert_summary && this.hass.states[this._config.entity_uv_alert_summary] !== undefined && this.hass.states[this._config.entity_uv_alert_summary].state !== 'unknown' && this.hass.states[this._config.entity_uv_alert_summary].state !== 'unavailable' ? this.hass.states[this._config.entity_uv_alert_summary].state !== "unknown" ? this.hass.states[this._config.entity_uv_alert_summary].state : "Not Applicable" : "---";
    return html`
      <li data-slot="uv_summary">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:weather-sunny"></ha-icon>
          </div>
          <div class="slot-text trim daytime-uv-text" title="${this.localeTextUVRating} ${uv}">${this.localeTextUVRating} ${uv}</div>
        </div>
      </li>
    `;
  }

  get slotFireDanger(): TemplateResult {
    const entity = this._config.entity_fire_danger;
    const fire = entity && this.hass.states[entity] !== undefined ? (this.hass.states[entity].state !== 'unknown' && this.hass.states[entity].state !== 'unavailable') ? this._config.option_color_fire_danger === false ? this.hass.states[entity].state : this.hass.states[entity].state.toLocaleUpperCase() : "Not Applicable" : "---";
    var fireStyle = entity && this._config.option_color_fire_danger !== false && this.hass.states[entity].attributes.color_fill ? `background-color:${this.hass.states[entity].attributes.color_fill}; color:${this.hass.states[entity].attributes.color_text};` : "";
    if (this._config.option_color_fire_danger === false) {
      return html`
      <li data-slot="fire_danger">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:fire"></ha-icon>
          </div>
          <div class="slot-text trim fire-danger-text" style="${fireStyle}">${fire} </div>
        </div>
      </li>`;
    } else {
      if (fireStyle === '') {
        fireStyle = "font-weight:300; padding-left:0px;";
      }
      return html`
      <li>
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:fire"></ha-icon>
          </div>
          <div class="slot-text trim fire-danger-text">
            <p class="fire-danger-text-color" style="${fireStyle}">${fire}</p>
          </div>
        </div>
      </li>`;
    }
  }

  // "(Gust 29km/h)": the label, then the figure and its unit as one piece that is never split
  private _gustPiece(value: string, units: TemplateResult): TemplateResult {
    return html`<span class="slot-gust"><div class="slot-text">(${this.localeTextGust}</div><span class="slot-piece"><div class="slot-text">${value}</div>${units})</span></span>`;
  }

  get slotWind(): TemplateResult {
    const beaufort = this._config.entity_wind_speed && this._config.option_show_beaufort ? html`<div class="slot-text">BFT: ${this.currentBeaufort} -</div>` : "";
    const bearing = this._config.entity_wind_bearing ? html`<div class="slot-text">${this.currentWindBearing}</div>` : "";
    const units = html`<div class="slot-text unit">${this.currentWindSpeedUnit}</div>`;
    const speed = this._config.entity_wind_speed ? html`<span class="slot-piece"><div class="slot-text">${this.currentWindSpeed}</div>${units}</span>` : "";
    // supplied by the card, and the provider gives no gusts: no "(Gust ---)", the way a missing feels-like leaves no line
    const noGusts = this._impliedKeys.has('entity_wind_gust') && this.currentWindGust === '---';
    // the texts wrap after the icon (#107): in a narrow card the gust was cut off, "SSW 2km/h (Gu". The gust goes whole to the next
    // line, and where even a line of its own is too narrow (a card of 6 columns, in Bulgarian) it breaks once, after its label
    const gust = this._config.entity_wind_gust && this._config.option_show_gust_in_wind !== false && !noGusts ? this._gustPiece(this.currentWindGust, units) : "";
    return html`
      <li data-slot="wind">
        <div class="slot">
          <div class="slot-icon">
            ${this._windIcon('mdi:weather-windy', this._config.option_wind_bearing_icon)}
          </div>
          <span class="slot-wrap">${beaufort}${bearing}${speed}${gust}</span>
        </div>
      </li>
    `;
  }

  get slotWindGust(): TemplateResult {
    if (!this._config.entity_wind_gust) return html``;
    const units = html`<div class="slot-text unit">${this.currentWindSpeedUnit}</div>`;
    return html`
      <li data-slot="wind_gust">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:weather-windy-variant"></ha-icon>
          </div>
          <div class="slot-text">${this.localeTextGust}&nbsp;</div>
          <div class="slot-text">${this.currentWindGust}</div>${units}
        </div>
      </li>
    `;
  }

  get slotWindKt(): TemplateResult {
    const beaufort = this._config.entity_wind_speed_kt && this._config.option_show_beaufort ? html`<div class="slot-text">BFT: ${this.currentBeaufortKt} -</div>` : "";
    const bearing = this._config.entity_wind_bearing ? html`<div class="slot-text">${this.currentWindBearing}</div>` : "";
    const units = html`<div class="slot-text unit">Kt</div>`;
    const speed = this._config.entity_wind_speed_kt ? html`<span class="slot-piece"><div class="slot-text">${this.currentWindSpeedKt}</div>${units}</span>` : "";
    const gust = this._config.entity_wind_gust_kt ? this._gustPiece(this.currentWindGustKt, units) : "";
    return html`
      <li data-slot="wind_kt">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:weather-windy"></ha-icon>
          </div>
          <span class="slot-wrap">${beaufort}${bearing}${speed}${gust}</span>
        </div>
      </li>
    `;
  }

  get slotVisibility(): TemplateResult {
    const vis = this.currentVisibility;
    // a weather entity says what its visibility is in
    const visEntity = this._config.entity_visibility;
    const visUnit = visEntity && visEntity.match('^weather.') !== null
      ? this.hass.states[visEntity]?.attributes?.visibility_unit as string | undefined
      : undefined;
    const units = vis !== "---" ? (visUnit ?? this.getUOM('length')) : "";
    return html`
      <li data-slot="visibility">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:weather-fog"></ha-icon>
          </div>
          <div class="slot-text visibility-text">${vis}</div>
          <div class="slot-text unit">${units}</div>
        </div>
      </li>
    `;
  }

  get slotSunNext(): TemplateResult {
    return this._config.entity_sun ? this.sunSet.next : html``;
  }

  get slotSunFollowing(): TemplateResult {
    return this._config.entity_sun ? this.sunSet.following : html``;
  }


  // Cloud cover measured rather than forecast: the ratio of what the pyranometer
  // reports to what a clear sky would deliver at this sun elevation. Daylight
  // only — at night there is no signal, so the slot falls back to a configured
  // provider value if there is one, and to '---' otherwise.
  // Cloud cover from the pyranometer as a fraction, or null when the sun is too
  // low, the sensor is missing, or its reading is unusable.
  // Cloud cover averaged over the last fifteen minutes. Broken cloud swings the
  // instantaneous reading violently — 181 to 513 W/m² inside three minutes on a
  // typical morning, which is the whole icon range — and the sky is not actually
  // changing that fast. Averaging turns "sun through a gap" back into "broken
  // cloud", which is what it is.
  // Rain rate in mm/h from the station's own gauge, or null when there is no
  // gauge or its reading is unusable. Not smoothed: unlike cloud cover, rain
  // starting is a real event and the card should say so at once.
  // Dew point says more about how the air will feel than temperature does: it
  // is the same figure whatever the temperature, and it is what people mean by
  // muggy. The bands are the ones used in forecasting.
  get comfortFromDewPoint(): string | null {
    if (this._config.option_show_comfort !== true) return null;
    const entity = this._config.entity_dew_point;
    if (!entity) return null;
    const stateObj = this.hass.states[entity];
    const fromWeather = entity.match('^weather.') !== null;
    if (!stateObj || (!fromWeather && (stateObj.state === 'unknown' || stateObj.state === 'unavailable'))) return null;
    let dew = Number(fromWeather ? stateObj.attributes?.dew_point : stateObj.state);
    if (!isFinite(dew)) return null;
    const unit = fromWeather ? stateObj.attributes?.temperature_unit : stateObj.attributes?.unit_of_measurement;
    if (String(unit ?? '').includes('F')) {
      dew = (dew - 32) * 5 / 9;
    }
    // US National Weather Service bands. They hold whatever the temperature is:
    // a dew point of 20°C feels the same at 24°C as at 35°C, because the amount
    // of moisture sweat has to compete with is the same.
    const key = dew < 10 ? 'comfort_dry'
      : dew < 13 ? 'comfort_pleasant'
      : dew < 16 ? 'comfort_comfortable'
      : dew < 18 ? 'comfort_slightly_humid'
      : dew < 21 ? 'comfort_humid'
      : dew < 24 ? 'comfort_muggy'
      : 'comfort_heavy';
    return tCard(this.locale, key);
  }

  // The gauge as the icon should read it: the live value, or the last real one
  // if the station has dropped out within the minute. It reports 'unavailable'
  // for a second or seven every so often (20:14:58 on 14 October, 08:06:09 on
  // 17 October); read as 'no gauge', each one handed the icon back to the
  // provider's rain for as long as it lasted. Only the icon holds on — the
  // slot goes on showing the truth — and only for a minute, so a gauge that has
  // really died cannot go on overruling for ever.
  //
  // A tick counts as rain for fifteen minutes. The piezo gauge reports in steps of
  // 0.6 mm/h, so in a light shower it reads 0.6 for ten minutes and 0.0 between the
  // ticks, and a reading of 0.0 does not mean it has stopped. On 19 October, between
  // 20:33 and 23:48, five bursts were separated by gaps of two and five minutes and
  // one lull of a hundred; taken at face value the icon changed about ten times.
  // Fifteen minutes bridges the gaps and still lets go in a lull.
  private _gaugeRateForIcon(): number | null {
    const entity = this._config?.entity_rain_rate;
    const live = this.measuredRainRateMmH;
    const cls = this.constructor as typeof PlatinumWeatherCard;
    const now = Date.now();
    if (live !== null && entity) {
      cls._gaugeSeen.set(entity, { t: now, rate: live });
      if (live > 0) {
        cls._gaugeRain.set(entity, { t: now, rate: live });
        return live;
      }
      const rain = cls._gaugeRain.get(entity);
      if (rain && now - rain.t <= 900000) return rain.rate;
      return live;
    }
    const seen = entity ? cls._gaugeSeen.get(entity) : undefined;
    if (seen && now - seen.t <= 60000) return seen.rate;
    return null;
  }

  get measuredRainRate(): number | null {
    const entity = this._config.entity_rain_rate;
    if (!entity) return null;
    const state = this.hass.states[entity];
    if (!state || state.state === 'unknown' || state.state === 'unavailable') return null;
    const rate = Number(state.state);
    return isFinite(rate) ? rate : null;
  }

  // The same rate in mm/h, for what compares it with thresholds in mm/h: the bands of the icon, the forecast and the effects. A gauge in another
  // unit was read as mm/h, so 0.5 in/h, which is heavy rain, made the light-rain icon. The slot shows measuredRainRate, in the unit of the sensor.
  get measuredRainRateMmH(): number | null {
    const rate = this.measuredRainRate;
    if (rate === null) return null;
    const unit = String(this.hass.states[this._config.entity_rain_rate ?? '']?.attributes?.unit_of_measurement ?? '').trim().toLowerCase();
    return rate * PlatinumWeatherCard.rainRatePerMmH(unit);
  }

  // millimetres an hour in one unit of a rain rate, for the units Home Assistant gives one in; a unit it does not know, or none, is mm/h
  static rainRatePerMmH(unit: string): number {
    switch (unit.replace(/\s+/g, '')) {
      case 'in/h': return 25.4;
      case 'in/d': return 25.4 / 24;
      case 'mm/min': return 60;
      case 'mm/s': return 3600;
      case 'mm/d': return 1 / 24;
      case 'cm/h': return 10;
      default: return 1;
    }
  }

  // Cloud cover for the forecast, which unlike the slot would rather have a
  // stale figure than none: a pyranometer says nothing after dark, and the sky
  // seldom turns over completely between dusk and dawn. Falls back to the last
  // daylight reading, and gives up once that is a day old.
  // Rain rate for the forecast, which unlike the slot should not forget a shower
  // the moment it stops. On 27 August it rained at 20:00, stopped for two hours
  // and resumed at 23:00 — and in the gap the forecast read 'fair, cooler',
  // which nobody standing outside would have agreed with.
  //
  // The slot keeps showing the true instantaneous rate; only the forecast holds
  // on, and only for ninety minutes, which is about the length of a gap between
  // showers in one convective spell rather than the start of a dry evening.
  get forecastRainRate(): number | null {
    const cls = this.constructor as typeof PlatinumWeatherCard;
    const now = this.measuredRainRateMmH;
    const gauge = this._config.entity_rain_rate;
    if (!gauge) return now;   // no gauge: nothing measured, nothing to remember
    if (now !== null && now > 0) {
      cls._lastRain.set(gauge, { t: Date.now(), rate: now });
      return now;
    }
    const last = cls._lastRain.get(gauge) ?? null;
    if (last === null) return now;
    if (Date.now() - last.t > 5400000) return now;
    // Report it as showery rather than at full strength: it is not raining this
    // minute, but the spell has not ended either.
    return Math.min(last.rate, 1);
  }

  get forecastCloudFraction(): number | null {
    const cls = this.constructor as typeof PlatinumWeatherCard;
    const now = this.measuredCloudFraction;
    const sensor = this._config.entity_solar_radiation;
    if (now !== null && sensor) {
      cls._lastDaylightCloud.set(sensor, { t: Date.now(), f: now });
      return now;
    }
    const last = (sensor ? cls._lastDaylightCloud.get(sensor) : undefined) ?? null;
    // Six hours, not a day. Checked against a real frontal event: the sky was
    // last measured at 38% on a Saturday afternoon, that figure was still being
    // reported through the night, and by the time rain arrived at six the next
    // morning the cloud had reached 84%. A fourteen-hour-old reading is not
    // information about the present sky, it is a memory of a different one.
    if (last !== null && Date.now() - last.t <= 21600000) return last.f;
    // And when the card has nothing of its own, the provider's: better a sky from met.no than a forecast made blind.
    return this.providerCloudFraction;
  }

  // The sky for the forecast when the card has measured nothing and remembers nothing: the provider's. First the entity that was named for
  // exactly this, entity_cloud_cover ('provider cloud cover, used at night when the pyranometer cannot help'), read as the slot reads it:
  // the attribute cloud_coverage of a weather entity, or the state of a sensor, in per cent. Then, when none is named or it gives no number, a guess:
  // the entity of the hourly forecast and the card's own weather entity, by the same attribute (met.no gives it). On 26 October at 21:11 Sager
  // said "fair and cooler" under a sky that met.no gave as 99% covered, for want of a sky to read. Null when nothing gives a number.
  get providerCloudFraction(): number | null {
    const f = this.namedCloudFraction;
    if (f !== null) return f;
    for (const entity of [this._config.entity_hourly, this._config.weather_entity]) {
      const f = PlatinumWeatherCard._percentToFraction(entity ? this.hass.states[entity]?.attributes?.cloud_coverage : undefined);
      if (f !== null) return f;
    }
    return null;
  }

  // The sky of the entity named for the night, entity_cloud_cover, as the slot reads it: the attribute cloud_coverage of a weather entity, or the
  // state of a sensor, in per cent. Null when none is named or it gives no number; nothing is guessed from other entities here.
  get namedCloudFraction(): number | null {
    const named = this._config?.entity_cloud_cover;
    const st = named ? this.hass?.states?.[named] : undefined;
    if (!named || !st) return null;
    return PlatinumWeatherCard._percentToFraction(named.startsWith('weather.') ? st.attributes?.cloud_coverage : st.state);
  }

  // A percentage, 0 to 100, as a fraction; null for anything that is not one (unknown, unavailable, empty, text, out of range).
  private static _percentToFraction(raw: unknown): number | null {
    if (typeof raw !== 'number' && typeof raw !== 'string') return null;
    if (typeof raw === 'string' && raw.trim() === '') return null;
    const percent = Number(raw);
    return isFinite(percent) && percent >= 0 && percent <= 100 ? percent / 100 : null;
  }

  get measuredCloudFraction(): number | null {
    const cls = this.constructor as typeof PlatinumWeatherCard;
    const instant = this._instantCloudFraction;
    const sensor = this._config.entity_solar_radiation;
    if (!sensor) return instant;
    const now = Date.now();
    let samples = cls._cloudSamples.get(sensor) ?? [];
    if (instant !== null) {
      // one sample per reading, however many cards of this sensor are asking
      const last = samples[samples.length - 1];
      if (!last || now - last.t > 5000) samples.push({ t: now, f: instant });
    }
    samples = samples.filter((s) => now - s.t <= 300000);
    cls._cloudSamples.set(sensor, samples);
    if (samples.length === 0) return instant;
    // Median, not mean: a five-minute window of broken cloud is a handful of
    // readings under cloud and one or two through a gap, and the mean lets those
    // few bright readings drag the answer toward 'clear' long after the gap has
    // closed. The median describes what the sky mostly is.
    const sorted = samples.map((s) => s.f).sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  }

  // The sun too low for a pyranometer to say anything: after dark, or under the cut-off of the morning or the evening (option_cloud_min_elevation_am
  // and _pm, 10 degrees unless set), the cut-offs _instantCloudFraction uses. With no sun entity, the night alone.
  private get _sunTooLowForPyranometer(): boolean {
    const sunState = this._config.entity_sun ? this.hass.states[this._config.entity_sun] : undefined;
    const elevation = Number(sunState?.attributes?.elevation);
    if (!sunState || !isFinite(elevation)) return this.dayOrNight === 'night';
    const azimuth = Number(sunState.attributes?.azimuth);
    const evening = isFinite(azimuth) ? azimuth > 180 : false;
    const configured = Number(evening ? this._config.option_cloud_min_elevation_pm : this._config.option_cloud_min_elevation_am);
    return elevation < (isFinite(configured) && configured > 0 ? configured : 10);
  }

  private get _instantCloudFraction(): number | null {
    const solarEntity = this._config.entity_solar_radiation;
    const sunEntity = this._config.entity_sun;
    if (!solarEntity || !sunEntity) return null;
    const solarState = this.hass.states[solarEntity];
    const sunState = this.hass.states[sunEntity];
    if (!solarState || !sunState) return null;
    if (solarState.state === 'unknown' || solarState.state === 'unavailable') return null;
    const measured = Number(solarState.state);
    const elevation = Number(sunState.attributes?.elevation);
    if (isNaN(measured) || isNaN(elevation)) return null;

    // Morning and evening cut-offs are separate because obstructions rarely
    // are: a building to the west shades the late sun while the eastern
    // horizon stays clear, and a single threshold then has to be set for the
    // worse side and throws away good readings on the other.
    const azimuth = Number(sunState.attributes?.azimuth);
    const evening = isFinite(azimuth) ? azimuth > 180 : false;
    const configured = Number(evening
      ? this._config.option_cloud_min_elevation_pm
      : this._config.option_cloud_min_elevation_am);
    const minElevation = isFinite(configured) && configured > 0 ? configured : 10;

    return cloudCoverFraction(measured, elevation,
      Number(this._config.option_forecast_altitude) || 0, minElevation);
  }

  get slotCloudCover(): TemplateResult {
    let display = '---';
    let icon = 'mdi:weather-cloudy';

    const fraction = this.measuredCloudFraction;

    if (fraction !== null) {
      const oktas = cloudCoverOktas(fraction);
      display = this._config.option_cloud_cover_oktas === true
        ? `${oktas}/8`
        : `${Math.round(fraction * 100)}%`;
      icon = oktas <= 1 ? 'mdi:weather-sunny'
        : oktas <= 3 ? 'mdi:weather-partly-cloudy'
        : oktas <= 6 ? 'mdi:weather-cloudy'
        : 'mdi:weather-cloudy';
    } else {
      // no usable measurement: show the provider's value if one is configured
      const fallback = this._config.entity_cloud_cover;
      if (fallback && this.hass.states[fallback]) {
        const fromWeather = fallback.match('^weather.') !== null;
        const state = fromWeather ? this.hass.states[fallback].attributes?.cloud_coverage : this.hass.states[fallback].state;
        if (state !== undefined && state !== 'unknown' && state !== 'unavailable' && isFinite(Number(state))) {
          display = `${Math.round(Number(state))}%`;
        }
      }
    }

    return html`
      <li data-slot="cloud_cover">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="${icon}"></ha-icon>
          </div>
          <div class="slot-text">${this.localeTextCloudCover}&nbsp;</div>
          <div class="slot-text cloud-cover-text">${display}</div>
        </div>
      </li>
    `;
  }

  get slotMoon(): TemplateResult {
    if (!this._config.entity_moon) return html``;
    const state = this.hass.states[this._config.entity_moon];
    if (!state) return html``;
    const phase = state.state;
    return html`
      <li data-slot="moon">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="${this.moonPhaseIcon(phase)}"></ha-icon>
          </div>
          ${this._config.option_moon_icon_only === true ? html`` : html`<div class="slot-text trim" title="${this.localeTextMoonPhase(phase)}">${this.localeTextMoonPhase(phase)}</div>`}
        </div>
      </li>
    `;
  }

  moonPhaseIcon(phase: string): string {
    switch (phase) {
      case 'new_moon':        return 'mdi:moon-new';
      case 'waxing_crescent': return 'mdi:moon-waxing-crescent';
      case 'first_quarter':   return 'mdi:moon-first-quarter';
      case 'waxing_gibbous':  return 'mdi:moon-waxing-gibbous';
      case 'full_moon':       return 'mdi:moon-full';
      case 'waning_gibbous':  return 'mdi:moon-waning-gibbous';
      case 'last_quarter':    return 'mdi:moon-last-quarter';
      case 'waning_crescent': return 'mdi:moon-waning-crescent';
      default:                return 'mdi:moon-full';
    }
  }

  localeTextMoonPhase(phase: string): string { return tMoonPhase(this.locale, phase); }

  get slotCustom1(): TemplateResult {
    var icon = this._config.custom1_icon ? this._config.custom1_icon : 'mdi:help-box';
    var value = this._config.custom1_value && this.hass.states[this._config.custom1_value] !== undefined ? this.hass.states[this._config.custom1_value].state : 'unknown';
    var unit = this._config.custom1_units ? this._config.custom1_units : '';
    var label = this._config.custom1_label ? this._config.custom1_label : '';
    return html`
      <li data-slot="custom1">
        <div class="slot-icon">
          <ha-icon icon=${icon}></ha-icon>
        </div>
        ${label ? html`<div class="slot-text label-text">${label}</div>` : html``}
        <div class="slot-text trim custom-1-text" title="${value}">${value}</div><div class="slot-text unit">${unit}</div>
      </li>
    `;
  }

  get slotCustom2(): TemplateResult {
    var icon = this._config.custom2_icon ? this._config.custom2_icon : 'mdi:help-box';
    var value = this._config.custom2_value && this.hass.states[this._config.custom2_value] !== undefined ? this.hass.states[this._config.custom2_value].state : 'unknown';
    var unit = this._config.custom2_units ? this._config.custom2_units : '';
    var label = this._config.custom2_label ? this._config.custom2_label : '';
    return html`
      <li data-slot="custom2">
        <div class="slot-icon">
          <ha-icon icon=${icon}></ha-icon>
        </div>
        ${label ? html`<div class="slot-text label-text">${label}</div>` : html``}
        <div class="slot-text trim custom-2-text" title="${value}">${value}</div><div class="slot-text unit">${unit}</div>
      </li>
    `;
  }

  get slotCustom3(): TemplateResult {
    var icon = this._config.custom3_icon ? this._config.custom3_icon : 'mdi:help-box';
    var value = this._config.custom3_value && this.hass.states[this._config.custom3_value] !== undefined ? this.hass.states[this._config.custom3_value].state : 'unknown';
    var unit = this._config.custom3_units ? this._config.custom3_units : '';
    var label = this._config.custom3_label ? this._config.custom3_label : '';
    return html`
      <li data-slot="custom3">
        <div class="slot-icon">
          <ha-icon icon=${icon}></ha-icon>
        </div>
        ${label ? html`<div class="slot-text label-text">${label}</div>` : html``}
        <div class="slot-text trim custom-3-text" title="${value}">${value}</div><div class="slot-text unit">${unit}</div>
      </li>
    `;
  }

  get slotCustom4(): TemplateResult {
    var icon = this._config.custom4_icon ? this._config.custom4_icon : 'mdi:help-box';
    var value = this._config.custom4_value && this.hass.states[this._config.custom4_value] !== undefined ? this.hass.states[this._config.custom4_value].state : 'unknown';
    var unit = this._config.custom4_units ? this._config.custom4_units : '';
    var label = this._config.custom4_label ? this._config.custom4_label : '';
    return html`
      <li data-slot="custom4">
        <div class="slot-icon">
          <ha-icon icon=${icon}></ha-icon>
        </div>
        ${label ? html`<div class="slot-text label-text">${label}</div>` : html``}
        <div class="slot-text trim custom-4-text" title="${value}">${value}</div><div class="slot-text unit">${unit}</div>
      </li>
    `;
  }

  // getters that return the value to be shown
  get forecastIcon(): string {
    const entity = this._config.entity_forecast_icon;
    if (!entity || !this.hass.states[entity]) return '---';
    const state = this.hass.states[entity].state;
    const cls = this.constructor as typeof PlatinumWeatherCard;
    const now = Date.now();
    // Some providers drop out for a moment at a fixed time: weather.ivarna103 goes
    // 'unavailable' for 0.2 to 0.5 seconds at the top of every hour. The last real
    // condition is held for ten seconds, so the icon does not flash N/A; a provider
    // that has really gone is shown as gone after that.
    if (state === 'unavailable' || state === 'unknown') {
      const last = cls._lastCondition.get(entity);
      return last && now - last.t <= 10000 ? last.state : state;
    }
    cls._lastCondition.set(entity, { t: now, state });
    return state;
  }

  get currentTemperature(): string {
    const entity = this._config.entity_temperature;
    const digits = this._config.option_show_overview_decimals === true ? 1 : 0;
    return entity && this.hass.states[entity]
      ? entity.match('^weather.') === null
        ? (Number(this.hass.states[entity].state)).toLocaleString(this.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits })
        : this.hass.states[entity].attributes.temperature !== undefined
          ? (Number(this.hass.states[entity].attributes.temperature)).toLocaleString(this.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits })
          : '---'
      : '---';
  }

  get currentApparentTemperature(): string {
    const entity = this._config.entity_apparent_temp;
    const digits = this._config.option_show_overview_decimals === true ? 1 : 0;
    //tjl Feature Add - Add capability to get Apparent Temperature from weather entity attribute
    if ( entity && this.hass.states[entity] ){
      // supplied by the card, and the provider has none: say nothing, rather than dashes
      if (this._impliedKeys.has('entity_apparent_temp') && this.hass.states[entity].attributes.apparent_temperature === undefined) return '';
      return entity && this.hass.states[entity]
        ? entity.match('^weather.') === null
          ? (Number(this.hass.states[entity].state)).toLocaleString(this.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits })
          : this.hass.states[entity].attributes.apparent_temperature !== undefined
            ? (Number(this.hass.states[entity].attributes.apparent_temperature)).toLocaleString(this.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits })
            : '---'
        : '---';
    } else {
      return '';
    }
  //return entity && this.hass.states[entity]
  //  ? (Number(this.hass.states[entity].state)).toLocaleString(this.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits })
  //  : '';
  }

  get currentHumidity(): string {
    const entity = this._config.entity_humidity;
    return entity && this.hass.states[entity]
      ? entity.match('^weather.') === null
        ? (this.hass.states[entity].state === 'unknown' || this.hass.states[entity].state === 'unavailable')
          ? '---'
          : (Number(this.hass.states[entity].state)).toLocaleString(this.locale)
        : this.hass.states[entity].attributes.humidity !== undefined
          ? (Number(this.hass.states[entity].attributes.humidity)).toLocaleString(this.locale)
          : '---'
      : '---';
  }

  get currentRainfall(): string {
    const entity = this._config.entity_rainfall;
    const digits = this._config.option_today_rainfall_decimals === true ? 1 : 0;
    return entity && this.hass.states[entity]
      ? (this.hass.states[entity].state === 'unknown' || this.hass.states[entity].state === 'unavailable')
        ? '---'
        : (Number(this.hass.states[entity].state)).toLocaleString(this.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits })
      : '---';
  }

  get currentPressure(): string {
    const entity = this._config.entity_pressure;
    var places = this._config.option_pressure_decimals ? Math.max(Math.min(this._config.option_pressure_decimals, 3), 0) : 0;
    if (!entity || !this.hass.states[entity]) return '---';
    const fromWeather = entity.match('^weather.') !== null;
    const value = PlatinumWeatherCard._number(fromWeather ? this.hass.states[entity].attributes.pressure : this.hass.states[entity].state);
    if (value === null) return '---';   // unknown, unavailable, null, empty
    return fromWeather
      ? value.toLocaleString(this.locale)
      : value.toLocaleString(this.locale, { minimumFractionDigits: places, maximumFractionDigits: places });
  }

  get currentVisibility(): string {
    const entity = this._config.entity_visibility;
    return entity && this.hass.states[entity]
      ? entity.match('^weather.') === null
        ? (this.hass.states[entity].state === 'unknown' || this.hass.states[entity].state === 'unavailable')
          ? '---'
          : (Number(this.hass.states[entity].state)).toLocaleString(this.locale)
        : this.hass.states[entity].attributes.visibility !== undefined
          ? (Number(this.hass.states[entity].attributes.visibility)).toLocaleString(this.locale)
          : '---'
      : '---';
  }

  // Compass point → degrees (shared by slot arrow and chart tooltip)
  private static readonly COMPASS_DEG: { [k: string]: number } = {
    N: 0, NNE: 22.5, NE: 45, ENE: 67.5, E: 90, ESE: 112.5, SE: 135, SSE: 157.5,
    S: 180, SSW: 202.5, SW: 225, WSW: 247.5, W: 270, WNW: 292.5, NW: 315, NNW: 337.5,
    // Cyrillic abbreviations — some providers (e.g. Weather Underground) return
    // wind bearings localized, mixed in with the Latin ones. Without these the
    // bearing resolves to null: no arrow in the forecast columns, and the local
    // Zambretti forecast silently drops its wind correction.
    // Bulgarian: С=север, И=изток, Ю=юг, З=запад
    'С': 0, 'ССИ': 22.5, 'СИ': 45, 'ИСИ': 67.5, 'И': 90, 'ИЮИ': 112.5, 'ЮИ': 135, 'ЮЮИ': 157.5,
    'Ю': 180, 'ЮЮЗ': 202.5, 'ЮЗ': 225, 'ЗЮЗ': 247.5, 'З': 270, 'ЗСЗ': 292.5, 'СЗ': 315, 'ССЗ': 337.5,
    // Russian / Ukrainian: восток / схід = В (С, Ю, З and the combinations match above)
    'В': 90, 'ССВ': 22.5, 'СВ': 45, 'ВСВ': 67.5, 'ВЮВ': 112.5, 'ЮВ': 135, 'ЮЮВ': 157.5,
  };

  // Numeric wind bearing in degrees (direction wind comes FROM), or null.
  // Accepts numeric degrees or compass text ("NW", "sse") — anything else → null
  get windBearingDegrees(): number | null {
    const entity = this._config.entity_wind_bearing;
    if (!entity || !this.hass.states[entity]) return null;
    const raw = entity.match('^weather.') === null
      ? this.hass.states[entity].state
      : this.hass.states[entity].attributes.wind_bearing;
    if (raw === undefined || raw === null || raw === '') return null;
    const n = Number(raw);
    if (!isNaN(n)) return n;
    const compass = (this.constructor as typeof PlatinumWeatherCard).COMPASS_DEG[String(raw).toUpperCase().trim()];
    return compass !== undefined ? compass : null;
  }

  // Arrow icon rotated to show where the wind blows TOWARD
  // (bearing 180 / "from south" → arrow points up), falls back to given icon
  private _windIcon(fallback: string, enabled: boolean | undefined): TemplateResult {
    const deg = this.windBearingDegrees;
    if (enabled === true && deg !== null) {
      return html`<ha-icon icon="mdi:arrow-up" style="display:inline-block; transform: rotate(${(deg + 180) % 360}deg);"></ha-icon>`;
    }
    return html`<ha-icon icon="${fallback}"></ha-icon>`;
  }

  get currentWindBearing(): string {
    const entity = this._config.entity_wind_bearing;
    return entity && this.hass.states[entity]
      ? entity.match('^weather.') === null
        ? (this.hass.states[entity].state === 'unknown' || this.hass.states[entity].state === 'unavailable')
          ? '---'
          : isNaN(Number(this.hass.states[entity].state))
          // a non-numeric state is legitimate here: compass text such as "NNE" or "ЮИ"
          ? this.hass.states[entity].state
          : this.windDirections[(Math.round((Number(this.hass.states[entity].state) / 360) * 16))]
        : this.hass.states[entity].attributes.wind_bearing !== undefined
          ? isNaN(Number(this.hass.states[entity].attributes.wind_bearing))
            ? this.hass.states[entity].attributes.wind_bearing
            : this.windDirections[(Math.round((Number(this.hass.states[entity].attributes.wind_bearing) / 360) * 16))]
          : '---'
      : '---';
  }

  get currentWindSpeed(): string {
    const digits = Math.max(Math.min(Number(this._config.option_wind_decimals ?? 0), 2), 0);
    const entity = this._config.entity_wind_speed;
    return entity && this.hass.states[entity]
      ? entity.match('^weather.') === null
        ? (this.hass.states[entity].state === 'unknown' || this.hass.states[entity].state === 'unavailable')
          ? '---'
          : (Number(this.hass.states[entity].state)).toLocaleString(this.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits })
        : this.hass.states[entity].attributes.wind_speed !== undefined
          ? (Number(this.hass.states[entity].attributes.wind_speed)).toLocaleString(this.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits })
          : '---'
      : '---';
  }

  get currentWindSpeedUnit(): string {
    const entity = this._config.entity_wind_speed;
    if (!entity || !this.hass.states[entity]) return this.getUOM('length') + '/h';
    if (entity.match('^weather.') !== null) {
      const unit = this.hass.states[entity].attributes.wind_speed_unit;
      return unit !== undefined ? unit : this.getUOM('length') + '/h';
    }
    // A plain sensor states its own unit; assuming km/h from the system's length
    // unit mislabels a station reporting m/s, kn or ft/s.
    const uom = this.hass.states[entity].attributes.unit_of_measurement;
    return typeof uom === 'string' && uom.length > 0 ? uom : this.getUOM('length') + '/h';
  }

  get currentWindGust(): string {
    const digits = Math.max(Math.min(Number(this._config.option_wind_decimals ?? 0), 2), 0);
    const entity = this._config.entity_wind_gust;

    //tjl Feature Add - Add capability to get current Wind Gust from weather entity attribute
    return entity && this.hass.states[entity]
      ? entity.match('^weather.') === null
        ? (this.hass.states[entity].state === 'unknown' || this.hass.states[entity].state === 'unavailable')
          ? '---'
          : (Number(this.hass.states[entity].state)).toLocaleString(this.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits })
        : this.hass.states[entity].attributes.wind_gust_speed !== undefined
          ? (Number(this.hass.states[entity].attributes.wind_gust_speed)).toLocaleString(this.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits })
          : '---'
      : '---';

  //return entity && this.hass.states[entity]
  //  ? (Number(this.hass.states[entity].state)).toLocaleString(this.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits }) : '---';
  }

  get currentWindSpeedKt(): string {
    const digits = Math.max(Math.min(Number(this._config.option_wind_decimals ?? 0), 2), 0);
    const entity = this._config.entity_wind_speed_kt;
    return entity && this.hass.states[entity]
      ? entity.match('^weather.') === null
        ? (Number(this.hass.states[entity].state)).toLocaleString(this.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits })
        : this.hass.states[entity].attributes.wind_speed !== undefined
          ? (Number(this.hass.states[entity].attributes.wind_speed)).toLocaleString(this.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits })
          : '---'
      : '---';
  }

  get currentWindGustKt(): string {
    const digits = Math.max(Math.min(Number(this._config.option_wind_decimals ?? 0), 2), 0);
    const entity = this._config.entity_wind_gust_kt;
    return entity && this.hass.states[entity]
      ? (Number(this.hass.states[entity].state)).toLocaleString(this.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits }) : '---';
  }

  // windDirections - returns set of possible wind directions by specified language
  get windDirections(): string[] { return tWindDirections(this.locale); }

  // beaufortWind - returns the wind speed on the beaufort scale
  // reference https://en.wikipedia.org/wiki/Beaufort_scale
  get currentBeaufort(): string {
    const entity = this._config.entity_wind_speed;
    if (entity && this.hass.states[entity] && !isNaN(Number(this.hass.states[entity].state))) {
      const value = Number(this.hass.states[entity].state);
      switch (this.hass.states[entity].attributes.unit_of_measurement) {
        case 'mph':
          if (value >= 73) return '12';
          if (value >= 64) return '11';
          if (value >= 55) return '10';
          if (value >= 47) return '9';
          if (value >= 39) return '8';
          if (value >= 32) return '7';
          if (value >= 25) return '6';
          if (value >= 19) return '5';
          if (value >= 13) return '4';
          if (value >= 8) return '3';
          if (value >= 4) return '2';
          if (value >= 1) return '1';
          return '0';
        case 'm/s':
          if (value >= 32.7) return '12';
          if (value >= 28.5) return '11';
          if (value >= 24.5) return '10';
          if (value >= 20.8) return '9';
          if (value >= 17.2) return '8';
          if (value >= 13.9) return '7';
          if (value >= 10.8) return '6';
          if (value >= 8) return '5';
          if (value >= 5.5) return '4';
          if (value >= 3.4) return '3';
          if (value >= 1.6) return '2';
          if (value >= 0.5) return '1';
          return '0';
        default: // Assume km/h
          if (value >= 118) return '12';
          if (value >= 103) return '11';
          if (value >= 89) return '10';
          if (value >= 75) return '9';
          if (value >= 62) return '8';
          if (value >= 50) return '7';
          if (value >= 39) return '6';
          if (value >= 29) return '5';
          if (value >= 20) return '4';
          if (value >= 12) return '3';
          if (value >= 6) return '2';
          if (value >= 2) return '1';
          return '0';
      }
    }
    return '---';
  }

  get currentBeaufortKt(): string {
    const entity = this._config.entity_wind_speed_kt;
    if (entity && this.hass.states[entity] && !isNaN(Number(this.hass.states[entity].state))) {
      const value = Number(this.hass.states[entity].state);
      {
        if (value >= 64) return '12';
        if (value >= 56) return '11';
        if (value >= 48) return '10';
        if (value >= 41) return '9';
        if (value >= 34) return '8';
        if (value >= 28) return '7';
        if (value >= 22) return '6';
        if (value >= 17) return '5';
        if (value >= 11) return '4';
        if (value >= 7) return '3';
        if (value >= 4) return '2';
        if (value >= 1) return '1';
        return '0';
      }
    }
    return '---';
  }

  // SunSetAndRise: returns set and rise information
  get sunSet(): { next: TemplateResult, following: TemplateResult, nextText: string, followingText: string, nextIcon: string, followingIcon: string } {
    var nextSunSet: string;
    var nextSunRise: string;
    switch (this.timeFormat) {
      case '12hour':
        nextSunSet = this._config.entity_sun && (this.hass.states[this._config.entity_sun] !== undefined) ? new Date(this.hass.states[this._config.entity_sun].attributes.next_setting).toLocaleTimeString(this.locale, { hour: 'numeric', minute: '2-digit', hour12: true }).replace(" am", "am").replace(" pm", "pm") : "";
        nextSunRise = this._config.entity_sun && (this.hass.states[this._config.entity_sun] !== undefined) ? new Date(this.hass.states[this._config.entity_sun].attributes.next_rising).toLocaleTimeString(this.locale, { hour: 'numeric', minute: '2-digit', hour12: true }).replace(" am", "am").replace(" pm", "pm") : "";
        break;
      case '24hour':
        nextSunSet = this._config.entity_sun && (this.hass.states[this._config.entity_sun] !== undefined) ? new Date(this.hass.states[this._config.entity_sun].attributes.next_setting).toLocaleTimeString(this.locale, { hour: '2-digit', minute: '2-digit', hour12: false }) : "";
        nextSunRise = this._config.entity_sun && (this.hass.states[this._config.entity_sun] !== undefined) ? new Date(this.hass.states[this._config.entity_sun].attributes.next_rising).toLocaleTimeString(this.locale, { hour: '2-digit', minute: '2-digit', hour12: false }) : "";
        break;
      case 'system':
        // the language of the card, as the time of the update has it (#104): the browser's language gave 4:35 PM on a German card
        nextSunSet = this._config.entity_sun && (this.hass.states[this._config.entity_sun] !== undefined) ? new Date(this.hass.states[this._config.entity_sun].attributes.next_setting).toLocaleTimeString(this.locale || navigator.language, { timeStyle: 'short' } as Intl.DateTimeFormatOptions).replace(" am", "am").replace(" pm", "pm") : "";
        nextSunRise = this._config.entity_sun && (this.hass.states[this._config.entity_sun] !== undefined) ? new Date(this.hass.states[this._config.entity_sun].attributes.next_rising).toLocaleTimeString(this.locale || navigator.language, { timeStyle: 'short' } as Intl.DateTimeFormatOptions).replace(" am", "am").replace(" pm", "pm") : "";
        break;
    }
    if ((this._config.entity_sun) && (this.hass.states[this._config.entity_sun] !== undefined)) {
      // Which comes first, and the day of each, from the times of Home Assistant (14 November): it counts the sun as risen at -0.83
      // degrees and moves next_rising to the next day then, while the card counted it risen at 0 degrees. For about four minutes at
      // dawn and at dusk the card took the morning for night, put the sunrise first and gave both times the day of the next sunrise,
      // today's sunset included. Each time has its own day now, shown only when that day is not today.
      const sunAttrs = this.hass.states[this._config.entity_sun].attributes ?? {};
      const rising = new Date(sunAttrs.next_rising);
      const setting = new Date(sunAttrs.next_setting);
      const today = new Date().toDateString();
      const withDay = (d: Date, text: string) => isNaN(d.getTime()) || d.toDateString() === today
        ? text : `${d.toLocaleDateString(this.locale, { weekday: 'short' })} ${text}`;
      nextSunRise = withDay(rising, nextSunRise);
      nextSunSet = withDay(setting, nextSunSet);
      const _sunElevation = sunAttrs.elevation;
      const _sunAbove = !isNaN(rising.getTime()) && !isNaN(setting.getTime())
        ? setting.getTime() < rising.getTime()
        : _sunElevation !== undefined ? _sunElevation > 0 : this.hass.states[this._config.entity_sun].state === 'above_horizon';
      if (_sunAbove) {
        return {
          'next': html`
            <li>
              <div class="slot-icon">
                <ha-icon id="sun-next-icon" icon="mdi:weather-sunset-down"></ha-icon>
              </div>
              <div class="slot-text sun-next-text">${nextSunSet}</div>
            </li>`,
          'following': html`
            <li>
              <div class="slot-icon">
                <ha-icon id="sun-following-icon" icon="mdi:weather-sunset-up"></ha-icon>
              </div>
              <div class="slot-text sun-following-text">${nextSunRise}</div>
            </li>`,
          'nextText': nextSunSet,
          'followingText': nextSunRise,
          'nextIcon': "mdi:weather-sunset-down",
          'followingIcon': "mdi:weather-sunset-up",
        };
      } else {
        return {
          'next': html`
            <li>
              <div class="slot-icon">
                <ha-icon id="sun-next-icon" icon="mdi:weather-sunset-up"></ha-icon>
              </div>
              <div class="slot-text sun-next-text">${nextSunRise}</div>
            </li>`,
          'following': html`
            <li>
              <div class="slot-icon">
                <ha-icon id="sun-following-icon" icon="mdi:weather-sunset-down"></ha-icon>
              </div>
              <div class="slot-text sun-following-text">${nextSunSet}</div>
            </li>`,
          'nextText': nextSunRise,
          'followingText': nextSunSet,
          'nextIcon': "mdi:weather-sunset-up",
          'followingIcon': "mdi:weather-sunset-down",
        };
      }
    } else {
      return {
        'next': html``,
        'following': html``,
        nextText: "",
        followingText: "",
        nextIcon: "",
        followingIcon: ""
      }
    }
  }

  // is12Hour - returns true if 12 hour clock or false if 24
  get timeFormat(): timeFormat {
    // Only the two that the card knows are taken as they are: anything else (`24`, a typo) means `system`, as it is not drawn otherwise.
    const own = this._config.option_time_format as string | undefined;
    if (own === '12hour' || own === '24hour') return own;
    // Read from HA system settings (Settings → Profile → Time format)
    const haTimeFormat = this.hass?.locale?.time_format;
    if (haTimeFormat === '12') return '12hour';
    if (haTimeFormat === '24') return '24hour';
    return 'system';
  }

  private _formatDate(d: Date): string {
    const haDateFormat = (this.hass?.locale as any)?.date_format;
    const locale = this.locale || navigator.language;
    switch (haDateFormat) {
      case 'DMY':
        return d.toLocaleDateString(locale, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).replace(',', '');
      case 'MDY':
        return d.toLocaleDateString(locale, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }).replace(',', '');
      case 'YMD':
        return d.toLocaleDateString(locale, { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' }).replace(',', '');
      default:
        // 'language' or undefined — use locale default
        return d.toLocaleDateString(locale, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).replace(',', '');
    }
  }

  // The weather behind the card (see effects.ts). Worked out once per draw, from the name the
  // card settled on for its icon, so that the picture and the effect cannot disagree.
  private _fxPlan: EffectPlan | null = null;

  private _effectsPlan(): EffectPlan | null {
    const quality = this._config?.option_effects;
    if (quality !== 'subtle' && quality !== 'full') return null;
    const force = this._effectsBeaufort();
    return effectPlan({
      iconName: this._effectiveIconName(this._weatherIcon(this.forecastIcon)),
      night: this.dayOrNight === 'night',
      rainRateMmH: this._gaugeRateForIcon(),
      cloudFraction: this.measuredCloudFraction,
      beaufort: force,
      // a strike of more than half an hour ago does not flash: a sensor that keeps the last distance until the next strike would flash for days
      lightningKm: this._lightningFresh() ? this._lightningDistance()?.km ?? null : null,
      temperatureC: this._temperatureC,
      visibilityKm: this._visibilityKm,
      sunElevation: this._sunAttribute('elevation'),
      sunMorning: (() => { const az = this._sunAttribute('azimuth'); return az === null ? null : az < 180; })(),
      minutesSinceRain: this._minutesSinceRain(),
      quality,
    });
  }

  // The Beaufort force of the wind for the effects, from the reading in its unit (a sensor, or the wind_speed of a weather entity): currentBeaufort
  // reads the state of entity_wind_speed in mph or m/s, so a card of a weather entity alone had no wind, and a sensor in knots was read as km/h.
  private _effectsBeaufort(): number | null {
    const r = this._reading(this._config.entity_wind_speed, 'wind_speed', 'wind_speed_unit');
    if (!r) return null;
    if (/^\s*(b(eau)?f(or)?t?|beaufort)\s*$/i.test(r.unit)) return Math.max(0, Math.min(12, Math.round(r.value)));
    // no unit: the one of the unit system of Home Assistant
    const kmh = windSpeedToKmh(r.value, r.unit || (this.getUOM('length') === 'mi' ? 'mph' : 'km/h'));
    // the upper bound of each force in km/h, 0 to 11; above 117 km/h is 12
    const upper = [0.99, 5, 11, 19, 28, 38, 49, 61, 74, 88, 102, 117];
    const f = upper.findIndex((u) => kmh <= u);
    return f === -1 ? 12 : f;
  }

  // the distance to the last strike is fresh: changed within half an hour (Blitzortung clears it by itself; others keep it until the next strike)
  private _lightningFresh(): boolean {
    const entity = this._config?.entity_lightning_distance;
    const changed = entity ? this.hass?.states?.[entity]?.last_changed : undefined;
    if (!changed) return true;
    const t = Date.parse(changed);
    return !isFinite(t) || Date.now() - t <= 30 * 60 * 1000;
  }

  // The readings the effects work from, as numbers in the units the effects want. The card's own getters
  // return text, in the language of the card, which is no use to arithmetic.
  private _reading(entity: string | undefined, weatherAttribute: string, unitAttribute: string): { value: number; unit: string } | null {
    if (!entity) return null;
    const st = this.hass?.states?.[entity];
    if (!st) return null;
    const fromWeather = entity.match('^weather.') !== null;
    const raw = fromWeather ? st.attributes?.[weatherAttribute] : (st.state === 'unknown' || st.state === 'unavailable' ? undefined : st.state);
    const value = raw === undefined || raw === null || raw === '' ? NaN : Number(raw);
    if (!isFinite(value)) return null;
    return { value, unit: String(st.attributes?.[fromWeather ? unitAttribute : 'unit_of_measurement'] ?? '') };
  }

  // The temperature of entity_temperature in °C: the state of a sensor in its unit_of_measurement, or the temperature attribute of a weather entity
  // in its temperature_unit (°F and K converted); with no unit, the one of the unit system of Home Assistant. For the effects and for the
  // sea-level correction of Sager and Zambretti (Sager read 68 °F as 68 °C, and the state of a weather entity as nothing).
  private get _temperatureC(): number | null {
    const r = this._reading(this._config?.entity_temperature, 'temperature', 'temperature_unit');
    if (!r) return null;
    const unit = (r.unit || this.getUOM('temperature')).replace(/[\s°º]/g, '').toUpperCase();
    if (unit === 'F') return (r.value - 32) * 5 / 9;
    if (unit === 'K') return r.value - 273.15;
    return r.value;
  }

  private get _visibilityKm(): number | null {
    const r = this._reading(this._config?.entity_visibility, 'visibility', 'visibility_unit');
    if (!r) return null;
    const unit = (r.unit || this.getUOM('length')).trim().toLowerCase();
    if (unit.startsWith('mi')) return r.value * 1.609344;
    if (unit === 'm') return r.value / 1000;
    if (unit === 'ft') return r.value * 0.0003048;
    return r.value;
  }

  // How long ago the gauge last read rain, in minutes: null when it rains now, when there is no gauge, or
  // when it has not been seen to rain.
  private _minutesSinceRain(): number | null {
    const live = this.measuredRainRate;
    if (live === null || live > 0) return null;
    const gauge = this._config.entity_rain_rate;
    const last = gauge ? (this.constructor as typeof PlatinumWeatherCard)._gaugeRain.get(gauge) : undefined;
    if (!last) return null;
    return (Date.now() - last.t) / 60000;
  }

  private _sunAttribute(name: 'elevation' | 'azimuth'): number | null {
    const entity = this._config?.entity_sun;
    const v = entity ? Number(this.hass?.states?.[entity]?.attributes?.[name]) : NaN;
    return isFinite(v) ? v : null;
  }

  private get _fxArea(): EffectsArea {
    return this._config?.option_effects_area === 'card' ? 'card' : 'overview';
  }

  // the class that makes a section a host for the layer, and the layer itself
  private _fxHost(area: EffectsArea): string {
    return this._fxPlan && this._fxArea === area ? ' fx-host' : '';
  }

  private _fxLayer(area: EffectsArea): TemplateResult {
    return this._fxPlan && this._fxArea === area ? effectsTemplate(this._fxPlan, area, this._fxBg) : html``;
  }

  // The card's background as a colour the effects can mix into (#86), read again when the theme
  // or dark mode changes (a new hass.themes), and when the card is put on a page again (a view
  // can have its own theme). Not on every update: reading a computed style is not free.
  private _fxBg: string | undefined;
  private _fxBgThemes: unknown;
  private _fxBgRead = false;

  private _readFxBackground(): void {
    const themes = this.hass?.themes;
    if (this._fxBgRead && themes === this._fxBgThemes) return;
    this._fxBgRead = true;
    this._fxBgThemes = themes;
    const read = () => {
      const bg = effectsBackground(this);
      if (bg !== this._fxBg) { this._fxBg = bg; this.requestUpdate(); }
    };
    read();
    // Home Assistant may put the new theme on the page a moment after the card hears of it
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => { if (this.isConnected) read(); });
  }

  // The name the card settles on for the icon: the provider's, then the sun's word on day
  // and night, then what the sensors can see. Everything that draws the weather from the
  // state of the sky (the icon, and the effects behind it) asks here, so they cannot disagree.
  // Whether the icon that _effectiveIconName gave was decided by the sensors (the measured sky), and not by the provider. The photoreal pack draws the two differently
  // for the second level: broken clouds for a sky of 55 to 85 per cent that was measured, and the sun with a cloud for what a provider calls partly cloudy.
  private _skyMeasured = false;

  private _effectiveIconName(iconName: string, forForecast = false, night = false): string {
    this._skyMeasured = false;
    // A forecast icon is a day icon: a day's icon is the day's. An hour that is night is the exception, and says so.
    let adjusted = forForecast ? iconName.replace('-night', '-day') : iconName;
    if (forForecast && night) adjusted = adjusted.replace('-day', '-night');
    // Providers can insist on a day/night variant that contradicts the sky — some
    // switch to their night daypart in mid-afternoon and report "clear-night" with
    // the sun 35° up. When a sun entity is configured, its elevation wins.
    if (!forForecast && this._config?.option_sun_overrides_icon !== false
        && this._config?.entity_sun && this.hass?.states[this._config.entity_sun]) {
      adjusted = this.dayOrNight === 'day'
        ? adjusted.replace('-night', '-day')
        : adjusted.replace('-day', '-night');
    }

    // A pyranometer sees the sky the provider is only predicting. Correct the
    // icon when the two flatly disagree — a claim of clear sky under 80% cloud,
    // or of overcast under a sun delivering nearly everything it could.
    if (!forForecast && this._config?.option_cloud_overrides_icon === true) {
      // A rain gauge sees what neither the provider nor the pyranometer can:
      // whether it is raining here, now. It outranks both — but only over a
      // plain sky icon, since a provider reporting snow, hail or a storm knows
      // something about the precipitation that a tipping bucket does not.
      // 'cloudy' has no day/night variant — it is the same grey either way — so
      // the suffix must be optional here. Requiring it meant a provider
      // reporting plain overcast was the one sky state the correction could not
      // touch, which is also the state it most often gets wrong: seen reporting
      // cloudy against a measured 17%.
      let isPlainSky = /^(clear|cloudy(-[123])?)(-(day|night))?$/.test(adjusted);
      const rate = this._gaugeRateForIcon();

      // A provider reporting rain, snow or a storm usually knows something the
      // sensors cannot see — but not when they flatly contradict it. Two ways
      // that can happen, and they are not the same.
      const cloud = this.measuredCloudFraction;

      // One: full sunshine and a dry gauge rule out a thunderstorm overhead,
      // whatever the forecast area as a whole is doing. A provider covers a
      // region, a station covers a garden.
      const sunlitAndDry = cloud !== null && cloud < 0.15
        && (rate === null || rate === 0);

      // Two: the provider says it is raining and the gauge says it is not. A
      // pyranometer cannot see rain, so cloud has no bearing here — but a gauge
      // measures precisely the claim being made, and under an overcast sky that
      // is the only instrument that can settle it. Requiring clear sky as well
      // meant the commonest disagreement of all went uncorrected: cloudy,
      // provider claims rain, nothing falling.
      //
      // Snow, hail and storms are excluded: a tipping bucket reads snow poorly
      // and cannot see lightning at all.
      const claimsRain = /^(rainy|pouring|drizzle)/.test(adjusted);
      const gaugeSaysDry = this._config?.entity_rain_rate !== undefined
        && rate !== null && rate === 0;
      const rainDenied = claimsRain && gaugeSaysDry;

      if ((sunlitAndDry || rainDenied) && !isPlainSky) isPlainSky = true;

      if (isPlainSky && rate !== null && rate > 0) {
        // Same meteorological bands the slot uses, so icon and reading agree.
          const name = rate < 2.5 ? 'rainy-1'
            : rate < 10 ? 'rainy-2'
            : 'rainy-3';
        adjusted = `${name}-${this.dayOrNight}`;
      } else if (isPlainSky) {
        const measured = this.measuredCloudFraction;
        // When the pyranometer has nothing to say (after dark, or the sun under its cut-off), the sky of the entity named for the night, which
        // the cloud slot shows and Sager reads: the icon read the provider alone, and on 6 November at 20:14 a partly cloudy night (a station of
        // Weather Underground, which measures no cloud) stood beside a cloud cover of 1% and "the sky is clear" (met.no). A plain sky only:
        // a forecast of cloud does not overrule a claim of rain, snow or a storm, so sunlitAndDry above stays the pyranometer's.
        // only when the sun is too low for a pyranometer: by day it changed the icon of a card with no pyranometer at all (my review of 2.7)
        const cloud = measured ?? (this._sunTooLowForPyranometer ? this.namedCloudFraction : null);
        if (cloud === null && rainDenied) {
          // The gauge has ruled the rain out, and the sky cannot be measured —
          // after dark, or with the sun under the cut-off — so there is nothing
          // to say which cloud it is. Rain does mean cloud, though, and plain
          // overcast is the one claim the provider's own report supports. The
          // alternative was to decide the rain was not real and then keep
          // showing it: provider 'rainy', gauge 0.0 mm/h, 14 and 17 October.
          adjusted = 'cloudy';
        } else if (cloud !== null) {
          // Bands, with hysteresis so a value sitting on a boundary does not
          // alternate: an icon that changes every few minutes is worse than one
          // that lags by a few. The cover is 1 - (measured / clear sky), and that
          // underrates a thick overcast, which lets through 10 to 25% of a clear
          // sky's light and so reads as 75 to 90%: with the edges at 55 and 85 a
          // sky of 84% (44 W/m2, the sun 23 degrees up) was drawn with the sun and
          // two thin streaks. The upper two edges are 50 and 75.
          const EDGES = [0.25, 0.50, 0.75];
          const MARGIN = 0.05;
          const cls = this.constructor as typeof PlatinumWeatherCard;
          // the band remembered for each source, so that the night sky does not hold the day's band, nor the day the night's
          const sensor = measured !== null ? (this._config.entity_solar_radiation ?? '') : `night:${this._config.entity_cloud_cover ?? ''}`;
          const band = cls._cloudBand.get(sensor) ?? null;
          let target = EDGES.filter((e) => cloud >= e).length;
          if (band !== null && target !== band) {
            const edge = EDGES[Math.min(band, target)];
            if (Math.abs(cloud - edge) < MARGIN) target = band;
          }
          cls._cloudBand.set(sensor, target);
          // Every band has a day and a night file; a bare name matches nothing
          // and the card renders N/A.
          adjusted = `${['clear', 'cloudy-1', 'cloudy-2', 'cloudy-3'][target]}-${this.dayOrNight}`;
          // measured only when the pyranometer gave it: the photoreal pack draws a measured sky of 55 to 85 per cent as broken clouds
          this._skyMeasured = measured !== null;
        }
      }
    }
    return adjusted;
  }

  // get the icon that matches the current conditions
  private _getIconUrl(iconName: string, forForecast = false, night = false): string {
    const pack = this._config?.icon_pack ?? 'default';
    const adjusted = this._effectiveIconName(iconName, forForecast, night);
    const measured = this._skyMeasured;

    if (pack === 'default') {
      const prefix = this._config?.option_static_icons ? 's-' : 'a-';
      return this._iconBaseUrl() + prefix + adjusted + '.svg';
    }

    const wccName = this._iconToWcc(adjusted);
    if (pack === 'ha-official')
      return `https://cdn.jsdelivr.net/gh/scinos/lovelace-weather-icons@main/svg/${this._iconToHa(adjusted)}.svg`;

    const metName = this._iconToMeteocons(adjusted);
    if (pack === 'meteocons-fill') return `https://cdn.jsdelivr.net/gh/basmilius/weather-icons/production/fill/all/${metName}.svg`;
    if (pack === 'meteocons-line') return `https://cdn.jsdelivr.net/gh/basmilius/weather-icons/production/line/all/${metName}.svg`;
    // The photoreal pack is WebPs in one module beside the card (p-<name>.webp, #41): the names of the custom pack, and more for the levels.
    // The pack is asked for with the version of the card in its address, which is what keeps a phone from showing an older picture.
    if (pack === 'photoreal') return this._iconBaseUrl() + 'p-' + this._iconToPhotoreal(adjusted, measured) + '.webp';
    if (pack === 'custom' && this._config?.icon_pack_path)
      return this._config.icon_pack_path.replace('{condition}', wccName);

    // a pack the card does not know is the default pack: so is wcc-2, the amCharts icons as Weather Chart Card ships them, the same drawings
    // with fewer pictures, which went in 2.7, so that a configuration that still names it does not break
    const prefix = this._config?.option_static_icons ? 's-' : 'a-';
    return this._iconBaseUrl() + prefix + adjusted + '.svg';
  }

  // The picture for an icon address: a file of the card's own packs is taken from the module of its pack (#41), and any other address
  // (a CDN, a custom path) is the address. _getIconUrl keeps naming the file, which says which picture it is.
  private _iconSrc(url: string): string {
    const base = this._iconBaseUrl();
    // a pack of the user's own, or one from a CDN, is its address, even with files named a-, s- or p- beside the card (review of 2.7, finding 6)
    const pack = this._config?.icon_pack ?? 'default';
    if (pack === 'custom' || pack === 'ha-official' || pack.startsWith('meteocons')) return url;
    if (!url.startsWith(base)) return url;
    const file = url.slice(base.length).split('?')[0];
    return iconData(base, file, CARD_VERSION, () => this.requestUpdate()) ?? url;
  }

  // Base directory of the card JS — strips filename AND query string
  // (import.meta.url may carry ?v=/?hacstag= cache-busting params that
  //  must not leak into icon URLs)
  private _iconBaseUrl(): string {
    const url = import.meta.url.split('?')[0];
    return url.substring(0, url.lastIndexOf('/') + 1);
  }

  private _iconToWcc(iconName: string): string {
    return this._wccOrNull(iconName) ?? 'cloudy';
  }

  // The WCC filename of an internal icon name, or null for a name that the card does not know at all (a pack that has a picture for that, and
  // the photoreal one has, can say so; the others give the plain cloud).
  private _wccOrNull(iconName: string): string | null {
    // Maps the OUTPUT of _weatherIcon() (internal icon names) to WCC filenames
    const map: { [key: string]: string } = {
      'clear-day':                      'clear-day',
      'clear-night':                    'clear-night',
      'cloudy-1-day':                   'partlycloudy-day',
      'cloudy-1-night':                 'partlycloudy-night',
      'cloudy-2-day':                   'partlycloudy-day',
      'cloudy-2-night':                 'partlycloudy-night',
      'cloudy':                         'cloudy',
      // The overcast band of the cloud cover (cloudy-3), which the table had not: it fell to 'exceptional', a tornado
      'cloudy-3-day':                   'cloudy',
      'cloudy-3-night':                 'cloudy',
      'haze-day':                       'fog',
      'haze-night':                     'fog',
      'frost-day':                      'snow',
      'frost-night':                    'snow',
      'rainy-2':                        'rain',
      // The moderate band of the rain gauge (2.5 to 10 mm/h) is named with a day or a night, as the other two are
      'rainy-2-day':                    'rain',
      'rainy-2-night':                  'rain',
      'wind':                           'wind',
      'fog-day':                        'fog',
      'fog-night':                      'fog',
      'rainy-1-day':                    'rain',
      'rainy-1-night':                  'rain',
      'rainy-3-day':                    'rain',
      'rainy-3-night':                  'rain',
      'dust':                           'exceptional',
      'snowy-3':                        'snow',
      'snow-and-sleet-mix':             'sleet',
      'scattered-thunderstorms-day':    'lightning-rain',
      'scattered-thunderstorms-night':  'lightning-rain',
      'rainy-3':                        'pouring',
      'tropical-storm':                 'exceptional',
      'rain-and-sleet-mix':             'sleet',
      'hail':                           'hail',
      'isolated-thunderstorms-day':     'lightning',
      'isolated-thunderstorms-night':   'lightning',
      'unknown':                        'cloudy',
    };
    return map[iconName] ?? this._guessWcc(iconName);
  }

  // A name that is not in the table is a new variant of a family that is, and should look like its family; it did look
  // like a tornado, for 'cloudy-3-day' and for 'rainy-2-day'. Only what is meant to be a tornado is one: a name that is not known at all
  // is the plain cloud, which says nothing, and not the alarming picture.
  private _guessWcc(n: string): string | null {
    const night = /-night$/.test(n);
    if (/^clear/.test(n)) return night ? 'clear-night' : 'clear-day';
    if (/^(cloudy|overcast)/.test(n)) return 'cloudy';
    if (/^(rainy|drizzle|showers?)/.test(n)) return 'rain';
    if (/^(snowy|frost)/.test(n)) return 'snow';
    if (/^(sleet|rain-and)/.test(n)) return 'sleet';
    if (/^(fog|haze|mist)/.test(n)) return 'fog';
    if (/^hail/.test(n)) return 'hail';
    if (/^wind/.test(n)) return 'wind';
    if (/thunder/.test(n)) return 'lightning-rain';
    if (/^(exceptional|tornado|hurricane)/.test(n)) return 'exceptional';
    return null;
  }

  // The photoreal pack has more pictures than the names of the custom pack, so that the levels of the sky and of the rain
  // can be told apart: a small cloud, a partly cloudy sky, and a sun nearly hidden; a light rain beside the rain. For the second level there are two pictures, because it has two sources:
  // a sky that the sensors measured at 55 to 85 per cent is broken clouds (a sun or a moon with torn streaks of cloud in front), and what a provider calls partly cloudy, or a forecast of it, is the sun with a cloud.
  // The custom pack keeps to its fifteen names.
  // It has a picture of its own for what the custom pack draws as a tornado, and it was not one: a tropical storm, dust, and a name that the card does not know at all.
  private _iconToPhotoreal(iconName: string, measured = false): string {
    if (iconName === 'tropical-storm' || iconName === 'dust' || iconName === 'unknown') return iconName;
    const sky = /^cloudy-([123])-(day|night)$/.exec(iconName);
    if (sky) return `${['mostlysunny', measured ? 'brokenclouds' : 'partlycloudy', 'mostlycloudy'][Number(sky[1]) - 1]}-${sky[2]}`;
    if (/^rainy-1(-|$)/.test(iconName)) return 'lightrain';
    return this._wccOrNull(iconName) ?? 'unknown';
  }

  // Maps our internal icon names to Home Assistant's own weather icons, which
  // scinos/lovelace-weather-icons publishes as standalone SVGs. The set is
  // keyed by HA condition names and has no day/night pair for most of them,
  // so several of ours collapse onto one file.
  private _iconToHa(iconName: string): string {
    const map: { [key: string]: string } = {
      'clear-day': 'sunny',
      'clear-night': 'clear-night',
      'cloudy-1-day': 'partlycloudy',
      'cloudy-1-night': 'partlycloudy-night',
      'cloudy-2-day': 'partlycloudy',
      'cloudy-2-night': 'partlycloudy-night',
      'cloudy-3-day': 'cloudy',
      'cloudy-3-night': 'cloudy',
      'cloudy': 'cloudy',
      'drizzle': 'rainy',
      'fog-day': 'fog',
      'fog-night': 'fog',
      'fog': 'fog',
      'hail': 'hail',
      'rainy-1-day': 'rainy',
      'rainy-1-night': 'rainy',
      'rainy-2-day': 'rainy',
      'rainy-2-night': 'rainy',
      'rainy-3-day': 'pouring',
      'rainy-3-night': 'pouring',
      'rainy-3': 'pouring',
      'rain-and-sleet-mix': 'snowy-rainy',
      'rain-and-snow-mix': 'snowy-rainy',
      'snowy-1-day': 'snowy',
      'snowy-1-night': 'snowy',
      'snowy-2-day': 'snowy',
      'snowy-2-night': 'snowy',
      'snowy-3-day': 'snowy',
      'snowy-3-night': 'snowy',
      'snow-and-sleet-mix': 'snowy-rainy',
      'isolated-thunderstorms-day': 'lightning',
      'isolated-thunderstorms-night': 'lightning',
      'scattered-thunderstorms-day': 'lightning-rainy',
      'scattered-thunderstorms-night': 'lightning-rainy',
      'thunderstorms': 'lightning-rainy',
      'wind': 'windy',
      'windy-variant': 'windy-variant',
      'dust': 'fog',
      'dust-wind': 'windy',
      'haze-day': 'fog',
      'haze-night': 'fog',
      'unknown': 'cloudy',
    };
    return map[iconName] ?? 'cloudy';
  }

  private _iconToMeteocons(iconName: string): string {
    // Maps the OUTPUT of _weatherIcon() (internal icon names) to Meteocons filenames
    const map: { [key: string]: string } = {
      'clear-day':                      'clear-day',
      'clear-night':                    'clear-night',
      'cloudy-1-day':                   'partly-cloudy-day',
      'cloudy-1-night':                 'partly-cloudy-night',
      'cloudy-2-day':                   'partly-cloudy-day',
      'cloudy-2-night':                 'partly-cloudy-night',
      // the overcast band, which the cloud correction picks under a thick sky; without
      // these two the card drew the pack's "not available" icon in its place
      'cloudy-3-day':                   'overcast-day',
      'cloudy-3-night':                 'overcast-night',
      'cloudy':                         'cloudy',
      'haze-day':                       'haze',
      'haze-night':                     'haze',
      'frost-day':                      'snow',
      'frost-night':                    'snow',
      'rainy-2':                        'drizzle',
      'wind':                           'wind',
      'fog-day':                        'fog',
      'fog-night':                      'fog',
      'rainy-1-day':                    'rain',
      'rainy-1-night':                  'rain',
      'rainy-3-day':                    'rain',
      'rainy-3-night':                  'rain',
      'dust':                           'dust-wind',
      'snowy-3':                        'snow',
      'snow-and-sleet-mix':             'sleet',
      'scattered-thunderstorms-day':    'thunderstorms-rain',
      'scattered-thunderstorms-night':  'thunderstorms-rain',
      'rainy-3':                        'rain',
      'tropical-storm':                 'tornado',
      'rain-and-sleet-mix':             'sleet',
      'hail':                           'hail',
      'isolated-thunderstorms-day':     'thunderstorms',
      'isolated-thunderstorms-night':   'thunderstorms',
      'unknown':                        'not-available',
    };
    return map[iconName] ?? 'not-available';
  }

  private _weatherIcon(conditions: string): string {
    switch (conditions) {
      case 'sunny':
      case 'clear': return this.iconClear;
      case 'mostly-sunny':
      case 'mostly_sunny': return this.iconMostlySunny;
      case 'partly-cloudy':
      case 'partly_cloudy':
      case 'partlycloudy': return this.iconPartlyCloudy;
      case 'cloudy': return this.iconCloudy;
      case 'hazy':
      case 'hazey':
      case 'haze': return this.iconHazy;
      case 'frost': return this.iconFrost;
      case 'light-rain':
      case 'light_rain': return this.iconLightRain;
      case 'wind':
      case 'windy': return this.iconWindy;
      case 'fog':
      case 'foggy': return this.iconFog;
      case 'showers':
      case 'shower': return this.iconShowers;
      case 'rain':
      case 'rainy': return this.iconRain;
      case 'dust':
      case 'dusty': return this.iconDust;
      case 'snow':
      case 'snowy': return this.iconSnow;
      case 'snowy-rainy':
      case 'snowy_rainy':
      case 'snowyrainy': return this.iconSnowRain;
      case 'storm':
      case 'storms': // the Bureau of Meteorology's plural (#95)
      case 'stormy': return this.iconStorm;
      case 'light-showers':
      case 'light-shower':
      case 'light_showers':
      case 'light_shower': return this.iconLightShowers;
      case 'heavy-showers':
      case 'heavy-shower':
      case 'heavy_showers':
      case 'heavy_shower':
      case 'pouring': return this.iconHeavyShowers;
      case 'cyclone': // the Bureau of Meteorology's word for it
      case 'tropical-cyclone':
      case 'tropical_cyclone':
      case 'tropicalcyclone': return this.iconCyclone;
      case 'clear-day':
      case 'clear_day': return this.iconClearDay;
      case 'clear-night':
      case 'clear_night': return this.iconClearNight;
      case 'sleet': return this.iconSleet;
      case 'partly-cloudy-day':
      case 'partly_cloudy_day': return this.iconPartlyCloudyDay;
      case 'partly-cloudy-night':
      case 'partly_cloudy_night': return this.iconPartlyCloudyNight;
      case 'hail': return this.iconHail;
      case 'lightning':
      case 'lightning-rainy':
      case 'lightning_rainy':
      case 'thunderstorm':
      case 'thunderstorms': return this.iconLightning;
      case 'windy-variant':
      case 'windy_variant': return this.iconWindyVariant;
    }
    return 'unknown';
  }

  get dayOrNight(): string {
    if (this._config.entity_sun && this.hass.states[this._config.entity_sun] !== undefined) {
      const sun = this.hass.states[this._config.entity_sun];
      // The sun entity's own verdict: Home Assistant flips it where the upper
      // limb meets the horizon, about 0.83° below the centre reaching it, and
      // the sunrise and sunset slots count from that instant. Waiting for the
      // elevation to clear 0° instead lagged it by some five minutes at each
      // end — a moon on the card at 07:23 with the sunrise slot already
      // pointing at tomorrow's.
      if (sun.state === 'above_horizon') return 'day';
      if (sun.state === 'below_horizon') return 'night';
      // An entity that is unavailable or an unexpected value: the elevation, at
      // the same horizon Home Assistant uses.
      const elevation = Number(sun.attributes?.elevation);
      if (sun.attributes?.elevation !== undefined && isFinite(elevation)) {
        return elevation > -0.833 ? 'day' : 'night';
      }
      return 'night';
    }
    return 'day';
  }

  get iconClear(): string {
    return `clear-${this.dayOrNight}`;
  }

  get iconMostlySunny(): string {
    return `cloudy-1-${this.dayOrNight}`;
  }

  get iconPartlyCloudy(): string {
    return `cloudy-2-${this.dayOrNight}`;
  }

  get iconCloudy(): string {
    return `cloudy`;
  }

  get iconHazy(): string {
    return `haze-${this.dayOrNight}`;
  }

  get iconFrost(): string {
    return `frost-${this.dayOrNight}`;
  }

  get iconLightRain(): string {
    return `rainy-2`;
  }

  get iconWindy(): string {
    return `wind`;
  }

  get iconFog(): string {
    return `fog-${this.dayOrNight}`;
  }

  get iconShowers(): string {
    return `rainy-1-${this.dayOrNight}`;
  }

  get iconRain(): string {
    return `rainy-3-${this.dayOrNight}`;
  }

  get iconDust(): string {
    return `dust`;
  }

  get iconSnow(): string {
    return `snowy-3`;
  }

  get iconSnowRain(): string {
    return `snow-and-sleet-mix`;
  }

  get iconStorm(): string {
    return `scattered-thunderstorms-${this.dayOrNight}`;
  }

  get iconLightShowers(): string {
    return `rainy-1-${this.dayOrNight}`;
  }

  get iconHeavyShowers(): string {
    return `rainy-3`;
  }

  get iconCyclone(): string {
    return `tropical-storm`;
  }

  get iconClearDay(): string {
    return `clear-day`;
  }

  get iconClearNight(): string {
    return `clear-night`;
  }

  get iconSleet(): string {
    return `rain-and-sleet-mix`;
  }

  get iconPartlyCloudyDay(): string {
    return `cloudy-1-day`;
  }

  get iconPartlyCloudyNight(): string {
    return `cloudy-1-night`;
  }

  get iconHail(): string {
    return `hail`;
  }

  get iconLightning(): string {
    return `isolated-thunderstorms-${this.dayOrNight}`;
  }

  get iconWindyVariant(): string {
    return `wind`;
  }

  get compact(): boolean {
    return this._config?.option_compact_slots === true;
  }

  // The language for Intl and toLocale*, and for the translations (which read uk as their ua: see resolveLang).
  get locale(): string | undefined {
    try {
      Intl.NumberFormat(this._config.option_locale);
      return PlatinumWeatherCard._intlLanguage(this._config.option_locale ?? this.hass?.locale?.language);
    } catch (e) {
      return PlatinumWeatherCard._intlLanguage(this.hass?.locale?.language);
    }
  }

  // The editor offers Ukrainian as `ua`, the card's own code for it; its language code is `uk`, and Intl, not knowing `ua`, fell back
  // to English: the days and the numbers of a card set to Ukrainian were English.
  private static _intlLanguage(code: string | undefined): string | undefined {
    if (code === undefined) return undefined;
    return /^ua(-|$)/i.test(code) ? 'uk' : code;
  }

  get localeTextFeelsLike(): string { return tCard(this.locale, 'feels_like'); }

  get localeTextCloudCover(): string { return tCard(this.locale, this.compact ? 'cloud_compact' : 'cloud_cover'); }

  get localeTextObservedMax(): string { return tCard(this.locale, this.compact ? 'obs_max' : 'observed_max'); }

  get localeTextObservedMin(): string { return tCard(this.locale, this.compact ? 'obs_min' : 'observed_min'); }

  get localeTextForecastMax(): string { return tCard(this.locale, this.compact ? 'forecast_max_compact' : 'forecast_max'); }

  get localeTextForecastMin(): string { return tCard(this.locale, this.compact ? 'forecast_min_compact' : 'forecast_min'); }

  get localeTextPosToday(): string { return this.compact ? '' : tCard(this.locale, 'pos_today'); }

  get localeTextPosTomorrow(): string { return tCard(this.locale, this.compact ? 'pos_tomorrow_compact' : 'pos_tomorrow'); }

  get localeTextUVRating(): string { return tCard(this.locale, 'uv_rating'); }

  get localeTextFireDanger(): string { return tCard(this.locale, 'fire_danger'); }

  get localeTextGust(): string { return tCard(this.locale, 'gust'); }

  // Unit for a precipitation reading. Prefers the sensor's own unit_of_measurement,
  // because getUOM('precipitation') can only answer mm-or-inches from the system's
  // length unit — wrong whenever a sensor reports something else (snow in cm, or a
  // rain gauge in inches on a metric system). Falls back to the old behaviour when
  // the entity has no unit, so nothing changes for anyone whose sensor is silent.
  // The unit an entity states for itself, whether it is a sensor or a weather
  // entity. Reported as issue #20: the card was taking the value from the
  // entity and the label from Home Assistant's global unit system, so an
  // instance set to US customary printed a Celsius reading as °F — the figure
  // was right and only the suffix was wrong, since nothing is ever converted.
  // A unit should come from wherever the number came from.
  private _entityUnit(entityId: string | undefined, weatherAttribute: string): string | null {
    if (!entityId) return null;
    const attributes = this.hass.states[entityId]?.attributes;
    if (!attributes) return null;
    const stated = entityId.match('^weather.') === null
      ? attributes.unit_of_measurement
      : attributes[weatherAttribute];
    return typeof stated === 'string' && stated.length > 0 ? stated : null;
  }

  private _precipUnit(entityId: string | undefined): string {
    return this._entityUnit(entityId, 'precipitation_unit')
      ?? this._entityUnit(this._config.weather_entity, 'precipitation_unit')
      ?? this.getUOM('precipitation');
  }

  getUOM(measure: string): string {
    const lengthUnit = this.hass.config.unit_system.length;

    switch (measure) {
      case 'air_pressure':
        // tjl Feature Add. Add weather entity and get air pressure units from weather entity attributes.
        const entity = this._config.entity_pressure;
        return entity && this.hass.states[entity]
          ? entity.match('^weather.') === null
            ? this.hass.states[entity].attributes.unit_of_measurement !== undefined 
              ? this.hass.states[entity].attributes.unit_of_measurement as string 
              : lengthUnit === 'km' 
                ? 'hPa' 
                : 'mbar'
            : this.hass.states[entity].attributes.pressure_unit !== undefined 
              ? this.hass.states[entity].attributes.pressure_unit 
              : '--'
          : '--';

//      return this._config.entity_pressure !== undefined && this.hass.states[this._config.entity_pressure].attributes.unit_of_measurement !== undefined ?
//        this.hass.states[this._config.entity_pressure].attributes.unit_of_measurement as string :
//        lengthUnit === 'km' ?
//          'hPa' :
//          'mbar';
      case 'length':
        return lengthUnit;
      case 'precipitation':
        return this._entityUnit(this._config.weather_entity, 'precipitation_unit')
          ?? (lengthUnit === 'km' ? 'mm' : 'in');
      case 'intensity': {
        const precip = this._entityUnit(this._config.weather_entity, 'precipitation_unit');
        if (precip) return `${precip}/h`;
        return lengthUnit === 'km' ? 'mm/h' : 'in/h';
      }
      case 'temperature': {
        // Prefer whatever the entity says, for the reason above; the system
        // setting is the last resort rather than the first.
        return this._entityUnit(this._config.entity_temperature, 'temperature_unit')
          ?? this._entityUnit(this._config.weather_entity, 'temperature_unit')
          ?? this.hass.config.unit_system.temperature
          ?? '';
      }
      default:
        return this.hass.config.unit_system[measure] || '';
    }
  }

  private _showConfigWarning(warnings: string[]): TemplateResult {
    // const errorCard = <LovelaceCard>document.createElement('hui-error-card');
    // eslint-disable-next-line no-console
    return html`
      <div class="config-warning" role="status">
        <ha-icon class="config-warning-icon" icon="mdi:alert-outline"></ha-icon>
        <div class="config-warning-lines">${warnings.map(warning => html`<div class="config-warning-text">${warning}</div>`)}</div>
      </div>
    `;
  }

  private _showWarning(warning: string): TemplateResult {
    return html`<hui-warning>${warning}</hui-warning>`;
  }

  private _showError(error: string): TemplateResult {
    const errorCard = document.createElement('hui-error-card');
    errorCard.setConfig({
      type: 'error',
      error,
      origConfig: this._config,
    });

    return html`${errorCard}`;
  }

  // https://lit.dev/docs/components/styles/
  get styles(): CSSResult {
    // Get config flags or set defaults if not configured
    const tooltipVisible = this._config.option_tooltips ? "visible" : "hidden";
    const tempFontWeight = this._config.temp_font_weight || "300";
    const tempFontSize = this._config.temp_font_size || "4em";
    const forecastTextFontSize = this._config.forecast_text_font_size || "21px";
    const forecastTextAlignment = this._config.forecast_text_alignment || "center";

    //tjl add ha-card styles from bramkragten's Weather-Card w/o margins, etc (which are already in the .card styles). 
    //  Provides for cursor to show on the card in support of tap/hold/double_tap actions
    return css`
      ha-card {
        cursor: pointer;
        overflow: hidden;
      }

      .card {
        padding: 8px 16px 8px 16px;
      }
      .content {
        align-items: center;
      }
      .card-header {
        font-size: 1.5em;
        color: var(--primary-text-color);
      }
      .section {
        margin: -1px;
        border: 1px solid transparent;
        padding-top: 8px;
        padding-bottom: 8px;
      }
      .updated {
        font-size: 0.9em;
        font-weight: 300;
        color: var(--primary-text-color);
      }
      .overview-top {
        display: flex;
        justify-content: space-between;
        flex-wrap: nowrap;
      }
      .stacked {
        position: absolute;
      }
      .top-left {
        display: flex;
        flex-direction: column;
        height: 120px;
      }
      .top-left-obs {
        display: flex;
        flex-direction: column;
      }
      .big-icon {
        height: 120px;
        width: 140px;
        position: relative;
      }
      /* The box is wider than it is high, and the picture is told to be all of it. An SVG fits itself in and keeps its
         proportions; a PNG, the photoreal pack or a custom one, was stretched to the box: the sun was an oval. */
      .big-icon img {
        object-fit: contain;
        object-position: center;
      }
      /* Meteocons (#37): the drawing fills about the half of its frame, and starts at a different height in each icon: a cloud, rain, snow or wind at about 17 of the 64 (a little lower
         in the fill style), a sun higher. The icon is enlarged by 1.3 and moved so that the top of its drawing is level with the top of the digits of the temperature: with the frame
         of 120 px the shift is 24.4 px less 2.4375 px (1.875 px a unit, times 1.3) for each unit of the top. --pwcc-meteocons-top is that top, by the pack and the name of the file.
         The sun, the moon and the partly cloudy icons are animated (rays that turn, a sun that moves), so their tops are those seen in a browser, the mean of frames over eight seconds,
         and not those of the still drawing (8, 11.5 and 12.5). */
      .big-icon.meteocons-line img, .big-icon.meteocons-fill img {
        transform: scale(1.3) translateY(calc(24.4px - 2.4375px * var(--pwcc-meteocons-top)));
      }
      .big-icon.meteocons-line img { --pwcc-meteocons-top: 17; }
      .big-icon.meteocons-line img[src*="/clear-day"] { --pwcc-meteocons-top: 10.1; }
      .big-icon.meteocons-line img[src*="/partly-cloudy-day"], .big-icon.meteocons-line img[src*="/overcast-day"] { --pwcc-meteocons-top: 12.8; }
      .big-icon.meteocons-line img[src*="/partly-cloudy-night"], .big-icon.meteocons-line img[src*="/overcast-night"] { --pwcc-meteocons-top: 13.4; }
      .big-icon.meteocons-line img[src*="/clear-night"] { --pwcc-meteocons-top: 14.5; }
      .big-icon.meteocons-fill img { --pwcc-meteocons-top: 18.1; }
      .big-icon.meteocons-fill img[src*="/clear-day"] { --pwcc-meteocons-top: 10.1; }
      .big-icon.meteocons-fill img[src*="/partly-cloudy-day"], .big-icon.meteocons-fill img[src*="/overcast-day"] { --pwcc-meteocons-top: 12.8; }
      .big-icon.meteocons-fill img[src*="/partly-cloudy-night"], .big-icon.meteocons-fill img[src*="/overcast-night"] { --pwcc-meteocons-top: 14; }
      .big-icon.meteocons-fill img[src*="/clear-night"] { --pwcc-meteocons-top: 15.5; }
      .unknown-forecast {
        position: relative;
        top: -30px;
        text-align: center;
      }
      .currentTemps {
        display: flex;
        align-self: flex-start;
        flex-direction: column;
        height: 60px;
      }
      .current-temp {
        display: table-row;
        margin-left: auto;
        padding: 2px 0px;
      }
      .temp {
        display:table-cell;
        font-weight: ${unsafeCSS(tempFontWeight)};
        font-size: ${unsafeCSS(tempFontSize)};
        color: var(--primary-text-color);
        position: relative;
        line-height: 74%;
      }
      .unit-temp-big {
        display: table-cell;
        vertical-align: top;
        font-weight: ${unsafeCSS(tempFontWeight)};
        font-size: 1.5em;
        color: var(--primary-text-color);
        position: relative;
        line-height: 74%;
      }
      .forecast-tabs {
        display: flex;
        gap: 4px;
        padding: 0 12px 6px;
      }
      .forecast-tab {
        flex: 1;
        padding: 4px 0;
        font: inherit;
        font-size: 0.8em;
        color: var(--primary-text-color);
        background: none;
        border: none;
        border-bottom: 2px solid transparent;
        opacity: 0.55;
        cursor: pointer;
      }
      .forecast-tab.active {
        opacity: 1;
        border-bottom-color: var(--primary-color);
      }
      .hourly-section {
        padding: 0 4px 6px;
      }
      .hourly-scroll {
        overflow-x: auto;
        overflow-y: hidden;
        /* A trackpad flick should not drag the dashboard sideways with it */
        overscroll-behavior-x: contain;
        scrollbar-width: thin;
      }
      .hourly-row {
        display: flex;
      }
      .hourly-col {
        flex: 0 0 auto;
        /* Wide enough for 'HH:MM' at this size, so the times never collide */
        min-width: 62px;
        text-align: center;
        padding: 2px 0;
      }
      .hourly-time {
        font-size: 0.78em;
        opacity: 0.75;
      }
      .hourly-icon {
        display: block;
        width: 30px;
        height: 30px;
        margin: 2px auto;
      }
      .hourly-temp {
        font-size: 0.92em;
      }
      .hourly-night {
        /* A faint wash, not a block: it should say where the day ends without
           making those hours harder to read than the rest. */
        background: rgba(50, 70, 110, 0.22);
        border-radius: 4px;
      }
      .hourly-wind {
        font-size: 0.7em;
        opacity: 0.65;
        min-height: 1em;
      }
      .hourly-pop {
        font-size: 0.72em;
        color: var(--pwcc-rain, #73c6ef);
        min-height: 1em;
      }
      .hourly-rain {
        font-size: 0.72em;
        color: var(--pwcc-rain, #73c6ef);
        min-height: 1em;
      }
      .comfort-row {
        display: table-row;
        margin-left: auto;
      }
      .comfort {
        display: table-cell;
        font-size: 0.85em;
        opacity: 0.75;
        text-align: right;
        padding-top: 2px;
      }
      .apparent-temp {
        display: table-row;
        margin-left: auto;
        height: 24px;
      }
      .apparent {
        display: table-cell;
        color: var(--primary-text-color);
        font-weight: 300;
        position: relative;
        line-height: 24px;
      }
      .unit-temp-small {
        display: table-cell;
        vertical-align: top;
        font-size: 10.5px;
        color: var(--primary-text-color);
        position: relative;
        line-height: 14px;
        padding-top: 3.6px;
        padding-left: 1px;
      }
      .line {
        margin-top : 7px;
        margin-bottom: -9px;
        color: var(--primary-text-color);
      }
      .forecast-text {
        font-size: ${unsafeCSS(forecastTextFontSize)};
        text-align: ${unsafeCSS(forecastTextAlignment)};
        line-height: 25px;
      }
      /* what follows the forecast: the sky, the wind, the temperature, the pressure */
      .forecast-details {
        font-size: 14px;
        line-height: 20px;
        margin-top: 4px;
        color: var(--secondary-text-color);
      }
      .forecast-text-right {
        font-size: ${unsafeCSS(forecastTextFontSize)};
        text-align: ${unsafeCSS(forecastTextAlignment)};
        width: 100%;
        align-items: center;
        display: flex;
        /* a column, so the details sit under the forecast and not glued to its end (#102) */
        flex-direction: column;
        justify-content: center;
        line-height: 25px;
        margin-left: -40px;
      }
      .variations {
        display: flex;
        flex-flow: row wrap;
        font-weight: 300;
        color: var(--primary-text-color);
        list-style: none;
        margin-block-start: 0px;
        margin-block-end: 0px;
        padding-inline-start: 8px;
      }
      .slot-list-item-1 {
        padding-right: 8px;
      }
      .variations > li,
      .variations-ugly > li {
        flex: 0 0 50%;
        min-width: 0;
        max-width: 50%;
        box-sizing: border-box;
        overflow: hidden;
      }
      .slot-list {
        list-style: none;
        padding: 0;
      }
      .slot-list li {
        height:24px;
        display: flex;
        align-items: center;
        min-width: 0;
      }
      .variations-ugly {
        display: flex;
        flex-flow: row wrap;
        justify-content: space-between;
        font-weight: 300;
        color: var(--primary-text-color);
        list-style: none;
        margin-block-start: 0px;
        margin-block-end: 0px;
        padding-inline-start: 8px;
      }
      .ha-icon {
        height: 24px;
        margin-right: 5px;
        color: var(--paper-item-icon-color);
      }
      .unit {
        font-size: 0.8em;
        display: table-cell;
        padding-left: 1px;
      }
      .warning-row {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 6px 10px;
        margin: 0 0 4px;
        border-left: 4px solid;
        border-radius: 4px;
        /* background is set inline: a tint of the severity colour */
      }
      .warning-row.level-orange {
        padding: 8px 10px;
        border-left-width: 5px;
      }
      .warning-row.level-orange .warning-text {
        font-weight: 600;
      }
      .warning-row.level-red {
        padding: 10px;
        border-left-width: 6px;
      }
      .warning-row.level-red .warning-text {
        font-weight: 700;
        font-size: 1.05em;
      }
      .warning-row.level-red .warning-icon {
        --mdc-icon-size: 24px;
      }
      .warning-icon {
        flex: 0 0 auto;
        --mdc-icon-size: 20px;
      }
      /* the soft style: the colour is the stripe and the icon, and it fades out to the right */
      .warning-row.soft,
      .warning-row.soft.level-orange,
      .warning-row.soft.level-red {
        position: relative;
        overflow: hidden;
        border-left: 0;
        border-radius: 10px;
        padding: 8px 12px 8px 14px;
        background: linear-gradient(90deg,
          color-mix(in srgb, var(--sev) 32%, transparent),
          color-mix(in srgb, var(--sev) 7%, transparent) 65%,
          transparent);
      }
      .warning-row.soft::before {
        content: "";
        position: absolute;
        left: 0;
        top: 7px;
        bottom: 7px;
        width: 3px;
        border-radius: 3px;
        background: var(--sev);
      }
      .warning-row.soft .warning-icon { color: var(--sev); }
      .warning-row.soft.level-red {
        padding: 10px 12px 10px 14px;
        background: linear-gradient(90deg,
          color-mix(in srgb, var(--sev) 44%, transparent),
          color-mix(in srgb, var(--sev) 12%, transparent) 70%,
          transparent);
      }
      .warning-pill {
        display: flex;
        align-items: center;
        gap: 8px;
        width: fit-content;
        max-width: 100%;
        margin: 0 0 4px;
        padding: 4px 12px 4px 8px;
        border-radius: 999px;
        font-size: 0.9em;
        background: color-mix(in srgb, var(--primary-text-color, #fff) 9%, transparent);
        border: 1px solid color-mix(in srgb, var(--primary-text-color, #fff) 16%, transparent);
        color: var(--secondary-text-color, var(--primary-text-color));
      }
      .warning-pill .warning-icon {
        --mdc-icon-size: 16px;
        color: var(--sev);
      }
      .warning-text {
        flex: 1 1 auto;
        min-width: 0;
        font-weight: 500;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .config-warning {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        margin: 8px 0 4px;
        padding: 6px 10px;
        border-radius: 8px;
        background: rgba(255, 166, 0, 0.12);
        color: var(--primary-text-color);
        font-size: 12px;
        line-height: 1.35;
        overflow-wrap: anywhere;
      }
      .config-warning-icon {
        color: var(--warning-color, #ffa600);
        --mdc-icon-size: 18px;
        flex: 0 0 auto;
      }
      .config-warning-lines {
        flex: 1 1 auto;
        min-width: 0;
      }
      .config-warning-text {
        white-space: normal;
      }
      .warning-row.multi .warning-text {
        white-space: normal;
        overflow: visible;
        text-overflow: clip;
        line-height: 1.25;
      }
      .warning-expiry {
        flex: 0 0 auto;
        font-size: 0.85em;
        color: var(--secondary-text-color);
        white-space: nowrap;
      }
      .slot-list .slot {
        display: flex;
        align-items: center;
        min-width: 0;
        width: 100%;
      }
      /* the texts of the wind after its icon: they wrap, and the gust goes whole to a second line when the column is too narrow (#107) */
      .slot-list .slot-wrap {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        min-width: 0;
        /* the spaces between the direction, the speed and the gust: a gap is only there between two pieces on one line, so a piece
           that goes to the next line starts at its edge, and does not leave a space alone on a line of its own */
        column-gap: 0.25em;
      }
      .slot-list .slot-gust {
        display: inline-flex;
        flex-wrap: wrap;
        align-items: center;
        max-width: 100%;
        column-gap: 0.25em;
      }
      /* the speed and its unit, the figure of the gust and its unit: never split */
      .slot-list .slot-piece {
        display: inline-flex;
        align-items: center;
        white-space: nowrap;
      }
      /* a wind slot that wraps grows by its second line instead of running into the next slot */
      .slot-list li[data-slot="wind"], .slot-list li[data-slot="wind_kt"] {
        height: auto;
        min-height: 24px;
      }
      .slot-list li[data-slot="wind"] .slot-wrap, .slot-list li[data-slot="wind_kt"] .slot-wrap {
        line-height: 22px;
        min-height: 24px;
        align-content: center;
      }
      /* on two lines or three the icon stays by the first, beside the direction it shows */
      .slot-list li[data-slot="wind"] .slot, .slot-list li[data-slot="wind_kt"] .slot {
        align-items: flex-start;
      }
      .overview-tappable {
        cursor: pointer;
        border-radius: 6px;
        transition: background 0.15s ease;
      }
      .overview-tappable:hover {
        background: var(--secondary-background-color, rgba(127, 127, 127, 0.15));
      }
      li.slot-tappable {
        cursor: pointer;
        border-radius: 6px;
        transition: background 0.15s ease;
      }
      li.slot-tappable:hover {
        background: var(--secondary-background-color, rgba(127, 127, 127, 0.15));
      }
      .slot-list .slot-icon {
        /* Centred rather than block: icons differ in internal geometry, and
           without this an icon whose artwork sits high in its box — the UV alert
           one, for instance — lifts its whole row above its neighbour. */
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 auto;
        position: relative;
        height: 18px;
        padding-right: 5px;
        color: var(--paper-item-icon-color);
      }
      .slot-icon ha-icon {
        display: flex;
        align-items: center;
        --mdc-icon-size: 18px;
      }
      .slot-text {
        display: table-cell;
        position: relative;
      }
      .slot-list .slot-text {
        display: block;
        flex: 0 0 auto;
        white-space: nowrap;
      }
      .slot-list .slot-text.trim {
        flex: 0 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .slot-forecast {
        font-size: 0.85em;
        opacity: 0.65;
      }
      .label-text {
        display: table-cell;
        position: relative;
        font-size: 0.85em;
        color: var(--secondary-text-color);
        padding-right: 4px;
      }
      .slot-list .label-text {
        display: block;
        flex: 0 0 auto;
        white-space: nowrap;
      }
      .fire-danger-text-color {
        display: inline-block;
        height: 18px;
        line-height: 20px;
        text-align: left;
        vertical-align: middle;
        margin: 0;
        padding-left: 4px;
        font-weight: 600;
        width: 108px;
      }
      .daily-forecast-horiz-section {
        display: flex;
        flex-flow: row wrap;
        width: 100%;
        margin: 0;
        clear: both;
      }
      .daily-forecast-horiz-section .day-horiz:nth-last-child(1) {
        border-right: transparent;
      }
      .day-horiz {
        flex: 1;
        min-width: 0;
        text-align: center;
        color: var(--primary-text-color);
        border-right: 0.5px solid rgba(217,217,217,0.25);
        box-sizing: border-box;
      }
      .daily-forecast-vert-section {
        display: flex;
        flex-flow: column nowrap;
        margin: 0 auto;
        clear: both;
      }
      .day-vert {
        flex: 1;
        color: var(--primary-text-color);
        border-top: 1px solid #d9d9d9;
        line-height: 24px;
        box-sizing: border-box;
        padding-bottom: 8px;
      }
      .day-vert-top {
        display: flex;
        width: 100%;
      }
      .day-vert-middle {
        display: flex;
        float: left;
        width: 100%;
      }
      .day-vert-bottom {
        text-align: left;
        float: left;
      }
      .day-vert-dayicon {
        width: 40px;
        text-align: left;
        float: left;
        margin-bottom: -8px;
      }
      .day-vert-temps {
        flex: 1;
        text-align: left;
        float: left;
        padding-left: 1em;
        padding-top: 0.5em;
      }
      .day-vert-rain {
        flex: 2;
        min-width: 0;
        text-align: left;
        float: left;
        padding-left: 1em;
        padding-top: 0.5em;
      }
      .dayname {
        text-transform: uppercase;
      }
      .dayname-with-date {
        font-size: 0.8em;
        letter-spacing: -0.2px;
        white-space: nowrap;
      }
      .dayname-vert {
        min-width: 40px;
        max-width: 40px;
        text-transform: uppercase;
      }
      .icon {
        width: 49px;
        height: 42px;
        margin: auto;
        display: inline-block;
        background-size: contain;
        background-position: center center;
        background-repeat: no-repeat;
        text-indent: -9999px;
      }
      .f-slot-horiz {
        display: inline-block;
        text-align: center;
        list-style: none;
        overflow: hidden;
        font-weight: 300;
        padding: 0;
        margin-block-start: 0;
        margin-block-end: -12px;
      }
      .f-slot-horiz-text {
        height:20px;
      }
      .f-slot-horiz-icon {
        height:50px;
      }
      .f-summary-vert {
        padding-left: 1em;
        font-weight: 400;
      }
      .f-firedanger-vert {
        text-align: right;
        font-weight: 300;
        margin-top: -24px;
      }
      /* One line of the days down. In a narrow card the label gives way and ends in an ellipsis; the figure and its unit are
         always shown whole (#106). At least 24 px, and a little more where the smaller unit on the baseline asks for it (the
         chance of rain and the rain take 26), as the table it used to be did: the days keep their height. */
      .f-slot-vert {
        display: flex;
        align-items: baseline;
        overflow: hidden;
        min-height: 24px;
        font-weight: 300;
      }
      .f-slot-vert > * {
        flex-shrink: 0;
      }
      .f-slot-vert > .unit-temp-small {
        align-self: flex-start;
      }
      .f-slot-vert > .f-label {
        flex-shrink: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .f-slot-minmax {
        width: 100%;
      }
      .chart-section {
        padding: 4px 0;
      }
      .f-extended {
        /* block, not inline-table: the latter swallows the line breaks that
           separate one forecast source from the next */
        display: block;
        font-size: 13px;
        font-weight: 300;
        padding-top: 8px;
        line-height:20px;
      }
      .extended-section .f-extended {
        padding-top: 0;
      }
      .highTemp {
        display: table-cell;
        font-weight: bold;
      }
      .lowTemp {
        display: table-cell;
        font-weight: 300;
      }
      .slash {
        padding-left: 2px;
        padding-right: 2px;
      }
      .high-temp {
        display: table-cell;
        font-weight: bold;
        width: 21px;
        text-align: right;
      }
      .low-temp {
        display: table-cell;
        font-weight: 300;
        width: 21px;
        text-align: right;
      }
      /* at least the 32 px it always had, so the figures stay where they were; a longer word (Макс:) takes what it needs */
      .temp-label {
        display: table-cell;
        min-width: 32px;
        font-weight: 300;
      }
      .f-label {
        display: table-cell;
        white-space: nowrap;
        padding-right: 0.2em;
      }
      .pop {
        display: table-cell;
        font-weight: 300;
        color: var(--primary-text-color);
      }
      .pos {
        display: table-cell;
        font-weight: 300;
        color: var(--primary-text-color);
        white-space: nowrap;
      }
      .fcasttooltip {
        position: relative;
        display: inline-block;
      }
      .fcasttooltip .fcasttooltipblock {
        visibility: hidden;
        background-color: rgba(10, 20, 40, 0.96);
        color: #FFFFFF;
        text-align: center;
        border-radius: 6px;
        border-style: solid;
        border-color: #FFA100;
        border-width: 1px;
        padding: 5px 0;
        position: absolute;
        z-index: 1;
        bottom: 107%;
        margin-left: -2px;
      }
      .fcasttooltip:hover .fcasttooltipblock {
        visibility: ${unsafeCSS(tooltipVisible)};
      }
      .fcasttooltiptext {
        padding-left: 8px;
        padding-right: 8px;
        color: #ffffff;
      }
    `;
  }
}
