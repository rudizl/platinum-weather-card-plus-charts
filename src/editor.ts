/* eslint-disable @typescript-eslint/no-explicit-any */
import { LitElement, html, svg, TemplateResult, css, CSSResultGroup } from 'lit';
import { HomeAssistant, fireEvent, LovelaceCardEditor } from 'custom-card-helpers';

import { keys } from 'ts-transformer-keys';

import { mdiPencil, mdiArrowDown, mdiArrowUp, mdiArrowLeft } from '@mdi/js';

import { tEditor } from './translations';
import { kmPer } from './distance';
import { readableOn } from './contrast';
import { iconData } from './icon-packs';
import { CARD_VERSION, SLOT_DEFAULTS } from './const';
import { WeatherCardConfig, layoutOverview, layoutOrientation, layoutDays, extendedDays, sectionType, timeFormat, sectionNames, pressureDecimals, HassCustomElement } from './types';
import { customElement, property, state } from 'lit/decorators.js';

// What a picker offers (see _PICKER_RULES in the editor): a sensor by its device class, its unit or its name, a weather entity by the attribute that the field reads.
type PickerRule = {
  classes?: string[];      // device classes of a sensor that fit
  units?: string[];        // units of a sensor that fit (with the name, when there is one)
  unitMatch?: RegExp;      // a unit that is written in many ways (UV index, UV...)
  options?: string;        // an enum sensor that has this option (a moon phase)
  name?: RegExp;           // what the name or the identifier has to say when the unit or the class says too little
  strictName?: boolean;    // the name is needed whatever the class or the unit says (a lightning distance is a distance, and so is a visibility)
  weather?: string;        // the attribute of a weather entity that the field reads
  hourly?: boolean;        // a weather entity that gives an hourly forecast
};

@customElement('platinum-weather-card-plus-charts-editor')
export class WeatherCardEditor extends LitElement implements LovelaceCardEditor {
  @property({ attribute: false }) public hass?: HomeAssistant;

  @state() private _config?: WeatherCardConfig;

  @state() private _helpers?: any;

  @state() private _subElementEditor: string | undefined = undefined;

  // „Ново в 2.7“ (2.7): the two options as they were before „Опитай“, while it is tried, and whether this browser has hidden the card.
  @state() private _whatsNewBefore?: { icon_pack?: unknown; option_effects?: unknown };
  @state() private _whatsNewHidden = WeatherCardEditor._whatsNewSeen();

  private _initialized = false;
  private _config_version = 8;

  public setConfig(config: WeatherCardConfig): void {
    // Home Assistant hands over a frozen configuration, all the way down (#92): nothing here writes into it. A section_order of the card's
    // sections, each once, is a new array in a new object; the one given is only read.
    const given: unknown[] = Array.isArray(config.section_order) ? config.section_order : [];
    const order = given.filter((s): s is sectionType => (sectionNames as unknown[]).includes(s));
    for (const section of sectionNames as sectionType[]) if (!order.includes(section)) order.push(section);
    const changed = !Array.isArray(config.section_order) || order.length !== given.length || order.some((s, i) => s !== given[i]);
    this._config = changed ? { ...config, section_order: order } : config;

    if (changed) {
      fireEvent(this, 'config-changed', { config: this.sortObjectByKeys(this._config) });
    }

    this.loadCardHelpers();
  }

  private sortObjectByKeys(object: { [x: string]: any; }) {
    return Object.keys(object).sort().reduce((r, k) => (r[k] = object[k], r), {});
  }

  private _configCleanup() {
    if (!this._config || !this.hass) {
      return;
    }

    let tmpConfig = { ...this._config };

    // Rename options
    if (tmpConfig.static_icons) {
      tmpConfig['option_static_icons'] = tmpConfig.static_icons;
      delete tmpConfig['static_icons'];
    }

    if (tmpConfig.time_format) {
      tmpConfig['option_time_format'] = tmpConfig.time_format === '12' ? '12hour' : '24hour';
      delete tmpConfig['time_format'];
    }

    if (tmpConfig.locale) {
      tmpConfig['option_locale'] = tmpConfig.locale;
      delete tmpConfig['locale'];
    }

    if (tmpConfig.show_today_decimals !== undefined) {
      tmpConfig['option_today_temperature_decimals'] = tmpConfig.show_today_decimals;
      delete tmpConfig['show_today_decimals'];
    }

    if (tmpConfig.show_decimals_pressure) {
      tmpConfig['option_pressure_decimals'] = tmpConfig.show_decimals_pressure;
      delete tmpConfig['show_decimals_pressure'];
    }

    if (tmpConfig.tooltips) {
      tmpConfig['option_tooltips'] = tmpConfig.tooltips;
      delete tmpConfig['tooltips'];
    }

    if (tmpConfig.show_beaufort) {
      tmpConfig['option_show_beaufort'] = tmpConfig.show_beaufort;
      delete tmpConfig['show_beaufort'];
    }

    if (tmpConfig.entity_daytime_high) {
      tmpConfig['entity_forecast_max'] = tmpConfig.entity_daytime_high;
      delete tmpConfig['entity_daytime_high'];
    }

    if (tmpConfig.entity_daytime_low) {
      tmpConfig['entity_forecast_min'] = tmpConfig.entity_daytime_low;
      delete tmpConfig['entity_daytime_low'];
    }

    if (tmpConfig.entity_current_conditions) {
      tmpConfig['entity_forecast_icon'] = tmpConfig.entity_current_conditions;
      delete tmpConfig['entity_current_conditions'];
    }

    if (tmpConfig.entity_current_text) {
      tmpConfig['entity_summary'] = tmpConfig.entity_current_text;
      delete tmpConfig['entity_current_text'];
    }

    if (tmpConfig.entity_daily_summary) {
      tmpConfig['entity_extended'] = tmpConfig.entity_daily_summary;
      delete tmpConfig['entity_daily_summary'];
    }

    if (tmpConfig.entity_forecast_high_temp_1) {
      tmpConfig['entity_forecast_max_1'] = tmpConfig.entity_forecast_high_temp_1;
      delete tmpConfig['entity_forecast_high_temp_1'];
    }

    if (tmpConfig.entity_forecast_low_temp_1) {
      tmpConfig['entity_forecast_min_1'] = tmpConfig.entity_forecast_low_temp_1;
      delete tmpConfig['entity_forecast_low_temp_1'];
    }

    if (tmpConfig.entity_possible_today) {
      tmpConfig['entity_pos'] = tmpConfig.entity_possible_today;
      delete tmpConfig['entity_possible_today'];
    }

    if (tmpConfig.entity_fire_danger_summary) {
      tmpConfig['entity_fire_danger'] = tmpConfig.entity_fire_danger_summary;
      delete tmpConfig['entity_fire_danger_summary'];
    }

    if (tmpConfig.show_decimals) {
      tmpConfig['option_show_overview_decimals'] = tmpConfig.show_decimals;
      delete tmpConfig['show_decimals'];
    }

    if (tmpConfig.show_separator) {
      tmpConfig['option_show_overview_separator'] = tmpConfig.show_separator;
      delete tmpConfig['show_separator'];
    }

    // Remane slot entries
    for (const slot of ['slot_l1', 'slot_l2', 'slot_l3', 'slot_l4', 'slot_l5', 'slot_l6', 'slot_l7', 'slot_l8', 'slot_r1', 'slot_r2', 'slot_r3', 'slot_r4', 'slot_r5', 'slot_r6', 'slot_r7', 'slot_r8']) {
      if (tmpConfig[slot] === 'daytime_high') tmpConfig[slot] = 'forecast_max';
      if (tmpConfig[slot] === 'daytime_low') tmpConfig[slot] = 'forecast_min';
    }

    // Remove unused entries
    const keysOfProps = keys<WeatherCardConfig>();
    for (const element in this._config) {
      if (!keysOfProps.includes(element)) {
        delete tmpConfig[element];
      }
    }

    tmpConfig = {
      ...tmpConfig,
      card_config_version: this._config_version,
    }

    this._config = tmpConfig;

    fireEvent(this, 'config-changed', { config: this.sortObjectByKeys(this._config) });
  }

  protected shouldUpdate(): boolean {
    if (!this._initialized) {
      this._initialize();
    }

    return true;
  }

  get _section_order(): sectionType[] | null {
    return this._config?.section_order || null;
  }

  get _text_card_title(): string {
    return this._config?.text_card_title || '';
  }

  get _text_card_title_2(): string {
    return this._config?.text_card_title_2 || '';
  }

  get _entity_update_time(): string {
    return this._config?.entity_update_time || '';
  }

  get _update_time_use_attr(): boolean {
    return this._config?.update_time_use_attr === true; // default off
  }

  get _update_time_name_attr(): string {
    return this._config?.update_time_name_attr || '';
  }

  get _text_update_time_prefix(): string {
    return this._config?.text_update_time_prefix || '';
  }

  get _overview_layout(): layoutOverview | '' {
    return this._config?.overview_layout || '';
  }

  get _entity_temperature(): string {
    return this._config?.entity_temperature || '';
  }

  get _entity_apparent_temp(): string {
    return this._config?.entity_apparent_temp || '';
  }

  get _entity_forecast_icon(): string {
    return this._config?.entity_forecast_icon || '';
  }

  get _entity_summary(): string {
    return this._config?.entity_summary || '';
  }

  get _option_show_overview_decimals(): boolean {
    return this._config?.option_show_overview_decimals === true; // default off
  }

  get _option_show_overview_separator(): boolean {
    return this._config?.option_show_overview_separator === true; // default off
  }

  get _entity_extended(): string {
    return this._config?.entity_extended || '';
  }

  get _extended_use_attr(): boolean {
    return this._config?.extended_use_attr === true; // default off
  }

  get _extended_name_attr(): string {
    return this._config?.extended_name_attr || '';
  }

  get _entity_todays_fire_danger(): string {
    return this._config?.entity_todays_fire_danger || '';
  }

  get _entity_todays_uv_forecast(): string {
    return this._config?.entity_todays_uv_forecast || '';
  }

  get _slot_l1(): string {
    return this._config?.slot_l1 || '';
  }

  get _slot_l2(): string {
    return this._config?.slot_l2 || '';
  }

  get _slot_l3(): string {
    return this._config?.slot_l3 || '';
  }

  get _slot_l4(): string {
    return this._config?.slot_l4 || '';
  }

  get _slot_l5(): string {
    return this._config?.slot_l5 || '';
  }

  get _slot_l6(): string {
    return this._config?.slot_l6 || '';
  }

  get _slot_l7(): string {
    return this._config?.slot_l7 || '';
  }

  get _slot_l8(): string {
    return this._config?.slot_l8 || '';
  }

  get _slot_r1(): string {
    return this._config?.slot_r1 || '';
  }

  get _slot_r2(): string {
    return this._config?.slot_r2 || '';
  }

  get _slot_r3(): string {
    return this._config?.slot_r3 || '';
  }

  get _slot_r4(): string {
    return this._config?.slot_r4 || '';
  }

  get _slot_r5(): string {
    return this._config?.slot_r5 || '';
  }

  get _slot_r6(): string {
    return this._config?.slot_r6 || '';
  }

  get _slot_r7(): string {
    return this._config?.slot_r7 || '';
  }

  get _slot_r8(): string {
    return this._config?.slot_r8 || '';
  }

  get _entity_observed_max(): string {
    return this._config?.entity_observed_max || '';
  }

  get _entity_observed_min(): string {
    return this._config?.entity_observed_min || '';
  }

  get _entity_forecast_max(): string {
    return this._config?.entity_forecast_max || '';
  }

  get _entity_forecast_min(): string {
    return this._config?.entity_forecast_min || '';
  }

  get _entity_temp_next(): string {
    return this._config?.entity_temp_next || '';
  }

  get _entity_temp_next_label(): string {
    return this._config?.entity_temp_next_label || '';
  }

  get _entity_temp_following(): string {
    return this._config?.entity_temp_following || '';
  }

  get _entity_temp_following_label(): string {
    return this._config?.entity_temp_following_label || '';
  }

  get _entity_wind_bearing(): string {
    return this._config?.entity_wind_bearing || '';
  }

  get _entity_wind_speed(): string {
    return this._config?.entity_wind_speed || '';
  }

  get _entity_wind_gust(): string {
    return this._config?.entity_wind_gust || '';
  }

  get _entity_wind_speed_kt(): string {
    return this._config?.entity_wind_speed_kt || '';
  }

  get _entity_wind_gust_kt(): string {
    return this._config?.entity_wind_gust_kt || '';
  }

  get _entity_visibility(): string {
    return this._config?.entity_visibility || '';
  }

  get _entity_sun(): string {
    return this._config?.entity_sun || '';
  }

  get _entity_moon(): string {
    return this._config?.entity_moon || '';
  }

  get _entity_pop(): string {
    return this._config?.entity_pop || '';
  }

  get _entity_pos(): string {
    return this._config?.entity_pos || '';
  }

  get _entity_possible_tomorrow(): string {
    return this._config?.entity_possible_tomorrow || '';
  }

  get _entity_humidity(): string {
    return this._config?.entity_humidity || '';
  }

  get _entity_pressure_trend(): string {
    return this._config?.entity_pressure_trend || '';
  }

  get _entity_pressure(): string {
    return this._config?.entity_pressure || '';
  }

  get _entity_uv_alert_summary(): string {
    return this._config?.entity_uv_alert_summary || '';
  }

  get _entity_fire_danger(): string {
    return this._config?.entity_fire_danger || '';
  }

  get _entity_rainfall(): string {
    return this._config?.entity_rainfall || '';
  }

  get _custom1_value(): string {
    return this._config?.custom1_value || '';
  }

  get _custom1_icon(): string {
    return this._config?.custom1_icon || '';
  }

  get _custom1_label(): string {
    return this._config?.custom1_label || '';
  }

  get _custom1_units(): string {
    return this._config?.custom1_units || '';
  }

  get _custom2_value(): string {
    return this._config?.custom2_value || '';
  }

  get _custom2_icon(): string {
    return this._config?.custom2_icon || '';
  }

  get _custom2_label(): string {
    return this._config?.custom2_label || '';
  }

  get _custom2_units(): string {
    return this._config?.custom2_units || '';
  }

  get _custom3_value(): string {
    return this._config?.custom3_value || '';
  }

  get _custom3_icon(): string {
    return this._config?.custom3_icon || '';
  }

  get _custom3_label(): string {
    return this._config?.custom3_label || '';
  }

  get _custom3_units(): string {
    return this._config?.custom3_units || '';
  }

  get _custom4_value(): string {
    return this._config?.custom4_value || '';
  }

  get _custom4_icon(): string {
    return this._config?.custom4_icon || '';
  }

  get _custom4_label(): string {
    return this._config?.custom4_label || '';
  }

  get _custom4_units(): string {
    return this._config?.custom4_units || '';
  }

  get _daily_forecast_layout(): layoutOrientation | '' {
    return this._config?.daily_forecast_layout || '';
  }

  get _daily_forecast_days(): layoutDays | null {
    return this._config?.daily_forecast_days || null;
  }

  get _daily_extended_forecast_days(): extendedDays | null {
    return this._config?.daily_extended_forecast_days ?? null;
  }

  get _entity_forecast_icon_1(): string {
    return this._config?.entity_forecast_icon_1 || '';
  }
  
get _weather_entity(): string {
    return this._config?.weather_entity || '';
  }

get _forecast_type(): string {
    // The strip cannot use an hourly forecast (the hours have their own row), so a
    // stored 'hourly' is shown as what the card reads it as, not as a blank.
    const type = this._config?.forecast_type || '';
    return type === 'hourly' ? 'daily' : type;
  }


  get _entity_summary_1(): string {
    return this._config?.entity_summary_1 || '';
  }

  get _entity_forecast_min_1(): string {
    return this._config?.entity_forecast_min_1 || '';
  }

  get _entity_forecast_max_1(): string {
    return this._config?.entity_forecast_max_1 || '';
  }

  get _entity_pop_1(): string {
    return this._config?.entity_pop_1 || '';
  }

  get _entity_pos_1(): string {
    return this._config?.entity_pos_1 || '';
  }

  get _entity_extended_1(): string {
    return this._config?.entity_extended_1 || '';
  }

  get _entity_fire_danger_1(): string {
    return this._config?.entity_fire_danger_1 || '';
  }

  get _daily_extended_use_attr(): boolean {
    return this._config?.daily_extended_use_attr === true; // default off
  }

  get _daily_extended_name_attr(): string {
    return this._config?.daily_extended_name_attr || '';
  }

  get _tap_action(): Record<string, unknown> | undefined {
    return this._config?.tap_action as Record<string, unknown> | undefined;
  }

  get _hold_action(): Record<string, unknown> | undefined {
    return this._config?.hold_action as Record<string, unknown> | undefined;
  }

  get _double_tap_action(): Record<string, unknown> | undefined {
    return this._config?.double_tap_action as Record<string, unknown> | undefined;
  }

  get _summary_1_use_attr(): boolean {
    return this._config?.summary_1_use_attr === true;
  }

  get _summary_1_name_attr(): string {
    return this._config?.summary_1_name_attr || '';
  }

  get _option_today_temperature_decimals(): boolean {
    return this._config?.option_today_temperature_decimals === true; // default off
  }

  get _option_today_rainfall_decimals(): boolean {
    return this._config?.option_today_rainfall_decimals === true; // default off
  }

  get _option_forecast_decimals(): boolean {
    return this._config?.option_forecast_decimals === true; // default off
  }

  get _option_show_gust_in_wind(): boolean {
    return this._config?.option_show_gust_in_wind !== false; // default on
  }

  get _icon_pack(): string {
    return this._config?.icon_pack || 'default';
  }

  // the weather effects behind the card: what the card reads, so a word it does not know shows as the default
  get _option_effects(): string {
    const v = this._config?.option_effects;
    return v === 'subtle' || v === 'full' ? v : 'off';
  }

  get _option_warning_style(): string {
    return this._config?.option_warning_style === 'classic' ? 'classic' : 'soft';
  }

  get _option_effects_area(): string {
    return this._config?.option_effects_area === 'card' ? 'card' : 'overview';
  }

  get _icon_pack_path(): string {
    return this._config?.icon_pack_path || '';
  }

  get _option_show_forecast_wind(): boolean {
    return this._config?.option_show_forecast_wind === true; // default off
  }

  get _option_show_forecast_pop(): boolean {
    return this._config?.option_show_forecast_pop !== false; // default on
  }

  get _option_show_current_day(): boolean {
    return this._config?.option_show_current_day === true; // default off
  }

  get _option_show_temperature_chart(): boolean {
    return this._config?.option_show_temperature_chart === true; // default off
  }

  get _option_show_precipitation_chart(): boolean {
    return this._config?.option_show_precipitation_chart === true; // default off
  }

  get _option_forecast_algorithm(): string {
    return this._config?.option_forecast_algorithm || 'zambretti';
  }

  get _entity_wind_bearing_6h(): string {
    return this._config?.entity_wind_bearing_6h || '';
  }

  get _option_pressure_decimals(): pressureDecimals | null {
    return this._config?.option_pressure_decimals || null;
  }

  get _option_wind_decimals(): number | null {
    return this._config?.option_wind_decimals ?? null;
  }

  get _forecast_text_alignment(): string {
    return this._config?.forecast_text_alignment || '';
  }

  get _option_color_fire_danger(): boolean {
    return this._config?.option_color_fire_danger !== false; // default on
  }

  get _option_daily_color_fire_danger(): boolean {
    return this._config?.option_daily_color_fire_danger !== false; // default on
  }

  get _option_tooltips(): boolean {
    return this._config?.option_tooltips === true; // default off
  }

  get _option_static_icons(): boolean {
    return this._config?.option_static_icons === true; // default off
  }

  get _option_time_format(): timeFormat | null {
    return this._config?.option_time_format ?? null;
  }

  get _option_locale(): string {
    return this._config?.option_locale || '';
  }

  get _optional_entities(): TemplateResult {
    const entities = new Set();
    // the defaults are those the card draws (#61)
    for (const slot of Object.keys(SLOT_DEFAULTS).map((p) => (this._config as Record<string, unknown> | undefined)?.[`slot_${p}`] as string || SLOT_DEFAULTS[p])) {
      switch (slot) {
        case 'observed_max':
          entities.add('entity_observed_max');
          break;
        case 'observed_min':
          entities.add('entity_observed_min');
          break;
        case 'forecast_max':
          entities.add('entity_forecast_max');
          break;
        case 'forecast_min':
          entities.add('entity_forecast_min');
          break;
        case 'temp_next':
          entities.add('entity_temp_next').add('entity_temp_next_label');
          break;
        case 'temp_following':
          entities.add('entity_temp_following').add('entity_temp_following_label');
          break;
        case 'temp_maximums':
          entities.add('entity_forecast_max').add('entity_observed_max');
          break;
        case 'temp_minimums':
          entities.add('entity_forecast_min').add('entity_observed_min');
          break;
        case 'wind':
          entities.add('entity_wind_bearing').add('entity_wind_speed').add('entity_wind_gust');
          break;
        case 'wind_kt':
          entities.add('entity_wind_bearing').add('entity_wind_speed_kt').add('entity_wind_gust_kt');
          break;
        case 'visibility':
          entities.add('entity_visibility');
          break;
        case 'sun_next':
          entities.add('entity_sun');
          break;
        case 'sun_following':
          entities.add('entity_sun');
          break;
        case 'moon':
          entities.add('entity_moon');
          break;
        case 'rain_rate':
          entities.add('entity_rain_rate');
          break;
        case 'uv_index':
          entities.add('entity_uv_index');
          break;
        case 'pm25':
          entities.add('entity_pm25');
          break;
        case 'pm10':
          entities.add('entity_pm10');
          break;
        case 'cloud_cover':
          entities.add('entity_solar_radiation');
          entities.add('entity_sun');
          entities.add('entity_cloud_cover');
          break;
        case 'pop':
          entities.add('entity_pop');
          break;
        case 'popforecast':
          entities.add('entity_pop').add('entity_pos');
          break;
        case 'humidity':
          entities.add('entity_humidity');
          break;
        case 'pressure':
          entities.add('entity_pressure');
          break;
        case 'uv_summary':
          entities.add('entity_uv_alert_summary');
          break;
        case 'fire_danger':
          entities.add('entity_fire_danger');
          break;
        case 'possible_today':
          entities.add('entity_pos');
          break;
        case 'possible_tomorrow':
          entities.add('entity_possible_tomorrow');
          break;
        case 'rainfall':
          entities.add('entity_rainfall');
          break;
        case 'custom1':
          entities.add('custom1');
          break;
        case 'custom2':
          entities.add('custom2');
          break;
        case 'custom3':
          entities.add('custom3');
          break;
        case 'custom4':
          entities.add('custom4');
          break;
      }
    }

    const entity_observed_max = entities.has("entity_observed_max") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_observed_max'} .value=${this._entity_observed_max} .includeDomains=${['sensor']} .entityFilter=${this._filterFor('entity_observed_max')}
          name="entity_observed_max" label=${this._t("entity_observed_max")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      ` : '';

    const entity_observed_min = entities.has("entity_observed_min") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_observed_min'} .value=${this._entity_observed_min} .includeDomains=${['sensor']} .entityFilter=${this._filterFor('entity_observed_min')}
          name="entity_observed_min" label=${this._t("entity_observed_min")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      ` : '';

    const entity_forecast_max = entities.has("entity_forecast_max") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_forecast_max'} .value=${this._entity_forecast_max} .includeDomains=${['sensor', 'weather']} .entityFilter=${this._filterFor('entity_forecast_max')}
          name="entity_forecast_max" label=${this._t("entity_forecast_max")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      ` : '';

    const entity_forecast_min = entities.has("entity_forecast_min") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_forecast_min'} .value=${this._entity_forecast_min} .includeDomains=${['sensor', 'weather']} .entityFilter=${this._filterFor('entity_forecast_min')}
          name="entity_forecast_min" label=${this._t("entity_forecast_min")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      ` : '';

    const entity_temp_next = entities.has("entity_temp_next") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_temp_next'} .value=${this._entity_temp_next} .includeDomains=${['sensor']} .entityFilter=${this._filterFor('entity_temp_next')}
          name="entity_temp_next" label=${this._t("entity_temp_next")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      ` : '';

    const entity_temp_next_label = entities.has("entity_temp_next_label") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_temp_next_label'} .value=${this._entity_temp_next_label} .includeDomains=${['sensor']}
          name="entity_temp_next_label" label=${this._t("entity_temp_next_label")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      ` : '';

    const entity_temp_following = entities.has("entity_temp_following") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_temp_following'} .value=${this._entity_temp_following} .includeDomains=${['sensor']} .entityFilter=${this._filterFor('entity_temp_following')}
          name="entity_temp_following" label=${this._t("entity_temp_following")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      ` : '';

    const entity_temp_following_label = entities.has("entity_temp_following_label") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_temp_following_label'} .value=${this._entity_temp_following_label} .includeDomains=${['sensor']}
          name="entity_temp_following_label" label=${this._t("entity_temp_fol_label")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      ` : '';

    const entity_wind_bearing = entities.has("entity_wind_bearing") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_wind_bearing'} .value=${this._entity_wind_bearing} .includeDomains=${['sensor', 'weather']} .entityFilter=${this._filterFor('entity_wind_bearing')}
          name="entity_wind_bearing" label=${this._t("entity_wind_bearing")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      ` : '';

    const entity_wind_speed = entities.has("entity_wind_speed") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_wind_speed'} .value=${this._entity_wind_speed} .includeDomains=${['sensor', 'weather']} .entityFilter=${this._filterFor('entity_wind_speed')}
          name="entity_wind_speed" label=${this._t("entity_wind_speed")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      ` : '';

    const entity_wind_gust = entities.has("entity_wind_gust") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_wind_gust'} .value=${this._entity_wind_gust} .includeDomains=${['sensor', 'weather']} .entityFilter=${this._filterFor('entity_wind_gust')}
          name="entity_wind_gust" label=${this._t("entity_wind_gust")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      ` : '';

    const entity_wind_speed_kt = entities.has("entity_wind_speed_kt") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_wind_speed_kt'} .value=${this._entity_wind_speed_kt} .includeDomains=${['sensor', 'weather']} .entityFilter=${this._filterFor('entity_wind_speed_kt')}
          name="entity_wind_speed_kt" label=${this._t("entity_wind_speed_kt")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      ` : '';

    const entity_wind_gust_kt = entities.has("entity_wind_gust_kt") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_wind_gust_kt'} .value=${this._entity_wind_gust_kt} .includeDomains=${['sensor']} .entityFilter=${this._filterFor('entity_wind_gust_kt')}
          name="entity_wind_gust_kt" label=${this._t("entity_wind_gust_kt")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      ` : '';

    const entity_visibility = entities.has("entity_visibility") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_visibility'} .value=${this._entity_visibility} .includeDomains=${['sensor', 'weather']} .entityFilter=${this._filterFor('entity_visibility')}
          name="entity_visibility" label=${this._t("entity_visibility")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      ` : '';

    const entity_sun = entities.has("entity_sun") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_sun'} .value=${this._entity_sun} .includeDomains=${['sun', 'sensor']}
          name="entity_sun" label=${this._t("entity_sun")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      ` : '';

    const entity_solar_radiation = entities.has("entity_solar_radiation") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_solar_radiation'} .value=${this._config?.entity_solar_radiation || ''} .includeDomains=${['sensor']} .entityFilter=${this._filterFor('entity_solar_radiation')}
          name="entity_solar_radiation" label=${this._t("entity_solar_radiation")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
        <div class="help-text">${this._t("entity_solar_radiation_hint")}</div>
      ` : '';

    const entity_cloud_cover = entities.has("entity_cloud_cover") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_cloud_cover'} .value=${this._config?.entity_cloud_cover || ''} .includeDomains=${['sensor', 'weather']} .entityFilter=${this._cloudCoverFilter}
          name="entity_cloud_cover" label=${this._t("entity_cloud_cover")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
        <div class="side-by-side">
          <div>
            <div class="toggle-row">
                <span class=${this._config?.option_cloud_cover_oktas ? "pwc-switch active" : "pwc-switch"} .value=${'option_cloud_cover_oktas'} @click=${this._toggleVisibility}></span>
                <span class="toggle-label">${this._t("cloud_cover_oktas")}</span>
              </div>
          </div>
          <div>
            <div class="toggle-row">
                <span class=${this._config?.option_cloud_overrides_icon ? "pwc-switch active" : "pwc-switch"} .value=${'option_cloud_overrides_icon'} @click=${this._toggleVisibility}></span>
                <span class="toggle-label">${this._t("cloud_overrides_icon")}</span>
              </div>
          </div>
        </div>
        <div class="help-text">${this._t("cloud_overrides_icon_hint")}</div>
      ` : '';

    const entity_uv_index = entities.has("entity_uv_index") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_uv_index'} .value=${this._config?.entity_uv_index || ''} .includeDomains=${['sensor', 'weather']} .entityFilter=${this._filterFor('entity_uv_index')}
          name="entity_uv_index" label=${this._t("entity_uv_index")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      ` : '';

    // the particulates (#42): only a concentration in µg/m³, which the slots band by the European index
    const airPicker = (key: 'entity_pm25' | 'entity_pm10') => entities.has(key) ? html`
        <ha-entity-picker .hass=${this.hass} .configValue=${key} .value=${this._config?.[key] || ''} .includeDomains=${['sensor']} .entityFilter=${this._filterFor(key)}
          name=${key} label=${this._t(key)} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>` : '';
    const entity_pm25 = airPicker('entity_pm25');
    const entity_pm10 = airPicker('entity_pm10');

    const entity_moon = entities.has("entity_moon") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_moon'} .value=${this._entity_moon} .includeDomains=${['sensor']} .entityFilter=${this._filterFor('entity_moon')}
          name="entity_moon" label=${this._t("entity_moon")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      ` : '';

    const entity_pop = entities.has("entity_pop") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_pop'} .value=${this._entity_pop} .includeDomains=${['sensor', 'weather']}
          name="entity_pop" label=${this._t("entity_pop")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      ` : '';

    const entity_pos = entities.has("entity_pos") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_pos'} .value=${this._entity_pos} .includeDomains=${['sensor', 'weather']} .entityFilter=${this._filterFor('entity_pos')}
          name="entity_pos" label=${this._t("entity_pos")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      ` : '';

    const entity_possible_tomorrow = entities.has("entity_possible_tomorrow") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_possible_tomorrow'} .value=${this._entity_possible_tomorrow} .includeDomains=${['sensor', 'weather']} .entityFilter=${this._filterFor('entity_possible_tomorrow')}
          name="entity_possible_tomorrow" label=${this._t("entity_2day_pos")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      ` : '';

    const entity_humidity = entities.has("entity_humidity") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_humidity'} .value=${this._entity_humidity} .includeDomains=${['sensor', 'weather']} .entityFilter=${this._filterFor('entity_humidity')}
          name="entity_humidity" label=${this._t("entity_humidity")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      ` : '';

    const entity_pressure = entities.has("entity_pressure") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_pressure'} .value=${this._entity_pressure} .includeDomains=${['sensor', 'weather']} .entityFilter=${this._filterFor('entity_pressure')}
          name="entity_pressure" label=${this._t("entity_pressure")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
        ${this._entity_pressure !== '' ? html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_pressure_trend'} .value=${this._entity_pressure_trend} .includeDomains=${['sensor', 'binary_sensor']}
          name="entity_pressure_trend" label=${this._t("entity_pressure_trend")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>` : html``}
      ` : '';

    const entity_uv_alert_summary = entities.has("entity_uv_alert_summary") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_uv_alert_summary'} .value=${this._entity_uv_alert_summary} .includeDomains=${['sensor']}
          name="entity_uv_alert_summary" label=${this._t("entity_uv_summary")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      ` : '';

    const entity_fire_danger = entities.has("entity_fire_danger") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_fire_danger'} .value=${this._entity_fire_danger} .includeDomains=${['sensor']}
          name="entity_fire_danger" label=${this._t("entity_fire_danger")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      ` : '';

    const entity_rainfall = entities.has("entity_rainfall") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_rainfall'} .value=${this._entity_rainfall} .includeDomains=${['sensor']} .entityFilter=${this._filterFor('entity_rainfall')}
          name="entity_rainfall" label=${this._t("entity_rainfall")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      ` : '';

    const entity_custom1 = entities.has("custom1") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'custom1_value'} .value=${this._custom1_value} .includeDomains=${['sensor']}
          name="custom1_value" label=${this._t("custom1_value")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
        <div class="side-by-side">
          <ha-icon-picker .configValue=${'custom1_icon'} .value=${this._custom1_icon} name="custom1_icon"
            label=${this._t("custom1_icon")} @value-changed=${this._valueChanged}>
          </ha-icon-picker>
          <ha-input label=${this._t("custom1_units")} .value=${this._custom1_units} .configValue=${'custom1_units'} @input=${this._valueChanged}>
          </ha-input>
        </div>
        <ha-input label=${this._t("custom1_label")} .value=${this._custom1_label} .configValue=${'custom1_label'} @input=${this._valueChanged}>
        </ha-input>
      ` : '';

    const entity_custom2 = entities.has("custom2") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'custom2_value'} .value=${this._custom2_value} .includeDomains=${['sensor']}
          name="custom2_value" label=${this._t("custom2_value")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
        <div class="side-by-side">
          <ha-icon-picker .configValue=${'custom2_icon'} .value=${this._custom2_icon} name="custom2_icon"
            label=${this._t("custom2_icon")} @value-changed=${this._valueChanged}>
          </ha-icon-picker>
          <ha-input label=${this._t("custom2_units")} .value=${this._custom2_units} .configValue=${'custom2_units'} @input=${this._valueChanged}>
          </ha-input>
        </div>
        <ha-input label=${this._t("custom2_label")} .value=${this._custom2_label} .configValue=${'custom2_label'} @input=${this._valueChanged}>
        </ha-input>
      ` : '';

    const entity_custom3 = entities.has("custom3") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'custom3_value'} .value=${this._custom3_value} .includeDomains=${['sensor']}
          name="custom3_value" label=${this._t("custom3_value")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
        <div class="side-by-side">
          <ha-icon-picker .configValue=${'custom3_icon'} .value=${this._custom3_icon} name="custom3_icon"
            label=${this._t("custom3_icon")} @value-changed=${this._valueChanged}>
          </ha-icon-picker>
          <ha-input label=${this._t("custom3_units")} .value=${this._custom3_units} .configValue=${'custom3_units'} @input=${this._valueChanged}>
          </ha-input>
        </div>
        <ha-input label=${this._t("custom3_label")} .value=${this._custom3_label} .configValue=${'custom3_label'} @input=${this._valueChanged}>
        </ha-input>
      ` : '';

    const entity_custom4 = entities.has("custom4") ?
      html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'custom4_value'} .value=${this._custom4_value} .includeDomains=${['sensor']}
          name="custom4_value" label=${this._t("custom4_value")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
        <div class="side-by-side">
          <ha-icon-picker .configValue=${'custom4_icon'} .value=${this._custom4_icon} name="custom4_icon"
            label=${this._t("custom4_icon")} @value-changed=${this._valueChanged}>
          </ha-icon-picker>
          <ha-input label=${this._t("custom4_units")} .value=${this._custom4_units} .configValue=${'custom4_units'} @input=${this._valueChanged}>
          </ha-input>
        </div>
        <ha-input label=${this._t("custom4_label")} .value=${this._custom4_label} .configValue=${'custom4_label'} @input=${this._valueChanged}>
        </ha-input>
      ` : '';

    return html`
      ${entity_observed_max}
      ${entity_observed_min}
      ${entity_forecast_max}
      ${entity_forecast_min}
      ${entity_temp_next}
      ${entity_temp_next_label}
      ${entity_temp_following}
      ${entity_temp_following_label}
      ${entity_wind_bearing}
      ${entity_wind_speed}
      ${entity_wind_gust}
      ${entity_wind_speed_kt}
      ${entity_wind_gust_kt}
      ${entity_visibility}
      ${entity_sun}
      ${entity_solar_radiation}
      ${entity_cloud_cover}
      ${entity_uv_index}
      ${entity_pm25}
      ${entity_pm10}
      ${entity_moon}
      ${entity_pop}
      ${entity_pos}
      ${entity_possible_tomorrow}
      ${entity_humidity}
      ${entity_pressure}
      ${entity_uv_alert_summary}
      ${entity_fire_danger}
      ${entity_rainfall}
      ${entity_custom1}
      ${entity_custom2}
      ${entity_custom3}
      ${entity_custom4}`;
  }

  // the unit of the chosen lightning detector, which its range is written in (#38); kilometres without one
  get _lightningUnit(): string {
    const entity = this._config?.entity_lightning_distance;
    const unit = entity ? this.hass?.states?.[entity]?.attributes?.unit_of_measurement : undefined;
    return typeof unit === 'string' && unit.trim() ? unit : 'km';
  }

  get _show_warning(): boolean {
    return this._config?.show_warning || false;
  }

  get _show_error(): boolean {
    return this._config?.show_error || false;
  }

  protected async firstUpdated(): Promise<void> {
    if (this._config && this.hass) {
      if (this._config.card_config_version !== this._config_version) {
        this._configCleanup();
      }
    }

    if (!customElements.get('ha-switch') || (!customElements.get('ha-input') && !customElements.get('ha-textfield')) || !customElements.get('ha-entity-picker')) {
      (customElements.get('hui-entities-card') as HassCustomElement)?.getConfigElement();
    }
  }

  private _sectionOverviewEditor(): TemplateResult {
    //tjl added weather as an included domain for Apparent Temp
    return html`
      <ha-entity-picker .hass=${this.hass} .configValue=${'entity_update_time'} .value=${this._entity_update_time} .includeDomains=${['sensor']} .entityFilter=${this._filterFor('entity_update_time')}
        name="entity_update_time" label=${this._t("entity_update_time")} allow-custom-entity
        @value-changed=${this._valueChangedPicker}>
      </ha-entity-picker>
      ${this._entity_update_time !== '' ? html`
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
              <span class=${this._update_time_use_attr !== false ? "pwc-switch active" : "pwc-switch"} .value=${'update_time_use_attr'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("use_attribute")}</span>
            </div>
        </div>
        ${this._entity_update_time !== '' && this._update_time_use_attr === true ? html`<ha-selector .hass=${this.hass} .entityId=${this._entity_update_time}
          .selector = ${{ attribute: { entity_id: this._entity_update_time } }} .required=${false}
          .configValue=${'update_time_name_attr'} .value=${this._update_time_name_attr} name="update_time_name_attr" label=${this._t("attribute")}
          allow-custom-value
          @value-changed=${this._valueChangedPicker}>
        </ha-selector>` : html``}
      </div>` : html``}
      <ha-input label=${this._t("update_time_prefix")} .value=${this._text_update_time_prefix}
        .configValue=${'text_update_time_prefix'} @input=${this._valueChanged}>
      </ha-input>
      ${this._overview_layout !== 'forecast' ?
        html`<ha-entity-picker .hass=${this.hass} .configValue=${'entity_temperature'} .value=${this._entity_temperature} .includeDomains=${['sensor', 'weather']} .entityFilter=${this._filterFor('entity_temperature')}
          name="entity_temperature" label=${this._t("entity_temperature")} allow-custom-entity
          @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_apparent_temp'} .value=${this._entity_apparent_temp} .includeDomains=${['sensor', 'weather']} .entityFilter=${this._filterFor('entity_apparent_temp')}
          name="entity_apparent_temp" label=${this._t("entity_apparent_temp")} allow-custom-entity
          @value-changed=${this._valueChangedPicker}>
      </ha-entity-picker>` : html``}
      ${this._overview_layout !== 'observations' ?
        html`<ha-entity-picker .hass=${this.hass} .configValue=${'entity_forecast_icon'} .value=${this._entity_forecast_icon} .includeDomains=${['sensor', 'weather']}
          name="entity_forecast_icon" label=${this._t("entity_forecast_icon")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
          </ha-entity-picker>
          <ha-entity-picker .hass=${this.hass} .configValue=${'entity_summary'} .value=${this._entity_summary} .includeDomains=${['sensor', 'weather']}
            name="entity_summary" label=${this._t("entity_summary")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
          </ha-entity-picker>` : html``}
    `;
  }


  private _hourlyForecastOptions(): TemplateResult {
    const hasEntity = !!this._config?.entity_hourly;
    return html`
      <div class="side-by-side">
        <ha-entity-picker .hass=${this.hass} .value=${this._config?.entity_hourly || ''}
          .configValue=${'entity_hourly'} @value-changed=${this._valueChangedPicker}
          .includeDomains=${['weather']} .entityFilter=${this._filterFor('entity_hourly')}
          name="entity_hourly" label=${this._t("entity_hourly")} allow-custom-entity>
        </ha-entity-picker>
      </div>
      <div class="help-text">${this._t("entity_hourly_hint")}</div>
      <div class="help-text">${this._t("hourly_switch_hint")}</div>
      ${hasEntity ? html`
      <div class="side-by-side">
        <div>
          <ha-input type="number" label=${this._t("hourly_forecast_hours")}
            .value=${this._config?.hourly_forecast_hours ?? ''}
            .configValue=${'hourly_forecast_hours'} @change=${this._valueChangedNumber}>
          </ha-input>
          <div class="help-text">${this._t("hourly_forecast_hours_hint")}</div>
        </div>
        <div>
          <ha-input type="number" label=${this._t("hourly_forecast_step")}
            .value=${this._config?.hourly_forecast_step ?? ''}
            .configValue=${'hourly_forecast_step'} @change=${this._valueChangedNumber}>
          </ha-input>
          <div class="help-text">${this._t("hourly_forecast_step_hint")}</div>
        </div>
      </div>
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
            <span class=${this._config?.option_hourly_shade_night !== false ? "pwc-switch active" : "pwc-switch"} .value=${'option_hourly_shade_night'} @click=${this._toggleVisibility}></span>
            <span class="toggle-label">${this._t("hourly_shade_night")}</span>
          </div>
          <div class="help-text">${this._t("hourly_shade_night_hint")}</div>
        </div>
        <div>
          <div class="toggle-row">
            <span class=${this._config?.option_hourly_precipitation !== false ? "pwc-switch active" : "pwc-switch"} .value=${'option_hourly_precipitation'} @click=${this._toggleVisibility}></span>
            <span class="toggle-label">${this._t("hourly_precipitation")}</span>
          </div>
          <div class="help-text">${this._t("hourly_precipitation_hint")}</div>
        </div>
      </div>
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
            <span class=${this._config?.option_hourly_wind ? "pwc-switch active" : "pwc-switch"} .value=${'option_hourly_wind'} @click=${this._toggleVisibility}></span>
            <span class="toggle-label">${this._t("hourly_wind")}</span>
          </div>
          <div class="help-text">${this._t("hourly_wind_hint")}</div>
        </div>
        <div>
          <div class="toggle-row">
            <span class=${this._config?.option_hourly_group ? "pwc-switch active" : "pwc-switch"} .value=${'option_hourly_group'} @click=${this._toggleVisibility}></span>
            <span class="toggle-label">${this._t("hourly_group")}</span>
          </div>
          <div class="help-text">${this._t("hourly_group_hint")}</div>
        </div>
      </div>
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
            <span class=${this._config?.option_hourly_pop !== false ? "pwc-switch active" : "pwc-switch"} .value=${'option_hourly_pop'} @click=${this._toggleVisibility}></span>
            <span class="toggle-label">${this._t("hourly_pop")}</span>
          </div>
          <div class="help-text">${this._t("hourly_pop_hint")}</div>
        </div>
      </div>` : html``}
    `;
  }

  private _sectionWarningsEditor(): TemplateResult {
    return html`
      <div class="side-by-side">
        <ha-entity-picker .hass=${this.hass} .value=${this._config?.entity_warning || ''}
          .configValue=${'entity_warning'} @value-changed=${this._valueChangedPicker}
          .includeDomains=${['binary_sensor']}
          name="entity_warning" label=${this._t("entity_warning")} allow-custom-entity>
        </ha-entity-picker>
      </div>
      <div class="help-text">${this._t("entity_warning_hint")}</div>
      <div class="side-by-side">
        <div>
          <ha-entity-picker .hass=${this.hass} .value=${this._config?.entity_lightning_distance || ''}
            .configValue=${'entity_lightning_distance'} @value-changed=${this._valueChangedPicker}
            .includeDomains=${['sensor']} .entityFilter=${this._filterFor('entity_lightning_distance')}
            name="entity_lightning_distance" label=${this._t("entity_lightning_distance")} allow-custom-entity>
          </ha-entity-picker>
        </div>
        <div>
          <ha-entity-picker .hass=${this.hass} .value=${this._config?.entity_lightning_azimuth || ''}
            .configValue=${'entity_lightning_azimuth'} @value-changed=${this._valueChangedPicker}
            .includeDomains=${['sensor']} .entityFilter=${this._filterFor('entity_lightning_azimuth')}
            name="entity_lightning_azimuth" label=${this._t("entity_lightning_azimuth")} allow-custom-entity>
          </ha-entity-picker>
        </div>
      </div>
      ${this._config?.entity_lightning_distance ? html`
      <div class="side-by-side">
        <div>
          <ha-input type="number" label=${this._t("lightning_max_distance").replace('{unit}', this._lightningUnit)}
            .value=${this._config?.option_lightning_max_distance ?? ''}
            .configValue=${'option_lightning_max_distance'} @change=${this._valueChangedNumber}>
          </ha-input>
          <div class="help-text">${this._t("lightning_max_distance_hint").replace('{default}', `${Math.round(50 / kmPer(this._lightningUnit))} ${this._lightningUnit}`)}</div>
        </div>
        <div></div>
      </div>` : html``}
      <div class="help-text">${this._t("entity_lightning_hint")}</div>
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
              <span class=${this._config?.option_warning_show_expiry !== false ? "pwc-switch active" : "pwc-switch"} .value=${'option_warning_show_expiry'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("warning_show_expiry")}</span>
            </div>
        </div>
        <div></div>
      </div>
    `;
  }

  private _sectionExtendedEditor(): TemplateResult {
    const attr_names: TemplateResult[] = [];
    if (this._extended_use_attr === true) {
      const attrs = this.hass !== undefined && this.hass.states[this._entity_extended] !== undefined ? this.hass.states[this._entity_extended].attributes : [];
      for (const element in attrs) {
        attr_names.push(html`<option value="${element}">${element}</option>`);
      }
    }

    return html`
      <ha-entity-picker .hass=${this.hass} .configValue=${'entity_extended'} .value=${this._entity_extended} .includeDomains=${['sensor', 'weather']}
        name="entity_extended" label=${this._t("entity_extended")} allow-custom-entity
        @value-changed=${this._valueChangedPicker}>
      </ha-entity-picker>
      ${this._entity_extended !== '' ? html`
        <div class="side-by-side">
          <div>
            <div class="toggle-row">
              <span class=${this._extended_use_attr !== false ? "pwc-switch active" : "pwc-switch"} .value=${'extended_use_attr'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("use_attribute")}</span>
            </div>
          </div>
          ${this._entity_extended !== '' && this._extended_use_attr === true ? html`<ha-selector .hass=${this.hass} .entityId=${this._entity_extended}
            .selector = ${{ attribute: { entity_id: this._entity_extended } }} .required=${false}
            .configValue=${'extended_name_attr'} .value=${this._extended_name_attr} name="extended_name_attr" label=${this._t("attribute")}
            allow-custom-value
            @value-changed=${this._valueChangedPicker}>
          </ha-selector>` : html``}
        </div>` : html``}
      <ha-entity-picker .hass=${this.hass} .configValue=${'entity_todays_uv_forecast'} .value=${this._entity_todays_uv_forecast} .includeDomains=${['sensor']}
        name="entity_todays_uv_forecast" label=${this._t("entity_uv_today")} allow-custom-entity
        @value-changed=${this._valueChangedPicker}>
      </ha-entity-picker>
      <ha-entity-picker .hass=${this.hass} .configValue=${'entity_todays_fire_danger'} .value=${this._entity_todays_fire_danger} .includeDomains=${['sensor']}
        name="entity_todays_fire_danger" label=${this._t("entity_fire_today")} allow-custom-entity
        @value-changed=${this._valueChangedPicker}>
      </ha-entity-picker>
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
              <span class=${this._config?.option_extended_separator !== false ? "pwc-switch active" : "pwc-switch"} .value=${'option_extended_separator'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("extended_separator")}</span>
            </div>
          <div class="help-text">${this._t("extended_separator_hint")}</div>
        </div>
        <div></div>
      </div>
    `;
  }

  // The labels come from the translations, slot_opt_<value> (#70); the four custom entities share one, numbered.
  private static readonly _SLOT_MENU = ['humidity', 'rainfall', 'rain_rate', 'uv_index', 'pm25', 'pm10', 'pressure', 'wind', 'wind_gust', 'wind_kt',
    'visibility', 'observed_max', 'observed_min', 'forecast_max', 'forecast_min', 'temp_next', 'temp_following', 'temp_maximums', 'temp_minimums',
    'sun_next', 'sun_following', 'moon', 'cloud_cover', 'pop', 'popforecast', 'possible_today', 'possible_tomorrow', 'uv_summary', 'fire_danger',
    'custom1', 'custom2', 'custom3', 'custom4', 'empty', 'remove'];
  private _slotOptions(currentValue: string): TemplateResult {
    const label = (v: string) => /^custom\d$/.test(v) ? this._t('slot_opt_custom').replace('{n}', v.slice(-1)) : this._t(`slot_opt_${v}`);
    return html`${WeatherCardEditor._SLOT_MENU.map((v) => html`<option value="${v}" ?selected=${currentValue === v}>${label(v)}</option>`)}`;
  }

  private _sectionSlotsEditor(): TemplateResult {

    return html`
      <div class="side-by-side">
        <div>
          <label class='mdc-label'>${this._t('slot_l1')}</label>
          <select class='ha-select-compat' .configValue=${'slot_l1'} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_l1)}
          </select>
        </div>
        <div>
          <label class='mdc-label'>${this._t('slot_r1')}</label>
          <select class='ha-select-compat' .configValue=${'slot_r1'} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_r1)}
          </select>
        </div>
      </div>
      <div class="side-by-side">
        <div>
          <label class='mdc-label'>${this._t('slot_l2')}</label>
          <select class='ha-select-compat' .configValue=${'slot_l2'} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_l2)}
          </select>
        </div>
        <div>
          <label class='mdc-label'>${this._t('slot_r2')}</label>
          <select class='ha-select-compat' .configValue=${'slot_r2'} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_r2)}
          </select>
        </div>
      </div>
      <div class="side-by-side">
        <div>
          <label class='mdc-label'>${this._t('slot_l3')}</label>
          <select class='ha-select-compat' .configValue=${'slot_l3'} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_l3)}
          </select>
        </div>
        <div>
          <label class='mdc-label'>${this._t('slot_r3')}</label>
          <select class='ha-select-compat' .configValue=${'slot_r3'} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_r3)}
          </select>
        </div>
      </div>
      <div class="side-by-side">
        <div>
          <label class='mdc-label'>${this._t('slot_l4')}</label>
          <select class='ha-select-compat' .configValue=${'slot_l4'} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_l4)}
          </select>
        </div>
        <div>
          <label class='mdc-label'>${this._t('slot_r4')}</label>
          <select class='ha-select-compat' .configValue=${'slot_r4'} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_r4)}
          </select>
        </div>
      </div>
      <div class="side-by-side">
        <div>
          <label class='mdc-label'>${this._t('slot_l5')}</label>
          <select class='ha-select-compat' .configValue=${'slot_l5'} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_l5)}
          </select>
        </div>
        <div>
          <label class='mdc-label'>${this._t('slot_r5')}</label>
          <select class='ha-select-compat' .configValue=${'slot_r5'} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_r5)}
          </select>
        </div>
      </div>
      <div class="side-by-side">
        <div>
          <label class='mdc-label'>${this._t('slot_l6')}</label>
          <select class='ha-select-compat' .configValue=${'slot_l6'} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_l6)}
          </select>
        </div>
        <div>
          <label class='mdc-label'>${this._t('slot_r6')}</label>
          <select class='ha-select-compat' .configValue=${'slot_r6'} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_r6)}
          </select>
        </div>
      </div>
      <div class="side-by-side">
        <div>
          <label class='mdc-label'>${this._t('slot_l7')}</label>
          <select class='ha-select-compat' .configValue=${'slot_l7'} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_l7)}
          </select>
        </div>
        <div>
          <label class='mdc-label'>${this._t('slot_r7')}</label>
          <select class='ha-select-compat' .configValue=${'slot_r7'} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_r7)}
          </select>
        </div>
      </div>
      <div class="side-by-side">
        <div>
          <label class='mdc-label'>${this._t('slot_l8')}</label>
          <select class='ha-select-compat' .configValue=${'slot_l8'} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_l8)}
          </select>
        </div>
        <div>
          <label class='mdc-label'>${this._t('slot_r8')}</label>
          <select class='ha-select-compat' .configValue=${'slot_r8'} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_r8)}
          </select>
        </div>
      </div>
      ${this._optional_entities}
    `;
  }


  private _sectionDailyForecastEditor(): TemplateResult {
    const attr_names: TemplateResult[] = [];
    if (this._daily_extended_use_attr === true) {
      const attrs = this.hass !== undefined && this.hass.states[this._entity_extended_1] !== undefined ? this.hass.states[this._entity_extended_1].attributes : [];
      for (const element in attrs) {
        attr_names.push(html`<option value="${element}">${element}</option>`);
      }
    }

    return html`
      <ha-entity-picker .hass=${this.hass} .configValue=${'weather_entity'} .value=${this._weather_entity} .includeDomains=${['weather']}
        name="weather_entity" label=${this._t("weather_entity")} allow-custom-entity
        @value-changed=${this._valueChangedPicker}>
      </ha-entity-picker>
      <label class='mdc-label'>${this._t('forecast_type')}</label>
      <select class='ha-select-compat' .configValue=${'forecast_type'} .value=${this._forecast_type} @change=${this._valueChanged}>
        <option value="">${this._t("opt_default")}</option>
        <option value="daily">${this._t("opt_daily")}</option>
        <option value="twice_daily">${this._t("opt_twice_daily")}</option>
      </select>
      <ha-entity-picker .hass=${this.hass} .configValue=${'entity_forecast_icon_1'} .value=${this._entity_forecast_icon_1} .includeDomains=${['sensor', 'weather']}
        name="entity_forecast_icon_1" label=${this._t("entity_forecast_icon_1")} allow-custom-entity
        @value-changed=${this._valueChangedPicker}>
      </ha-entity-picker>
      <ha-entity-picker .hass=${this.hass} .configValue=${'entity_summary_1'} .value=${this._entity_summary_1} .includeDomains=${['sensor', 'weather']}
        name="entity_summary_1" label=${this._t("entity_summary_1")} allow-custom-entity
        @value-changed=${this._valueChangedPicker}>
      </ha-entity-picker>
      ${this._entity_summary_1 !== '' && !this._entity_summary_1.match('^weather.') ? html`
        <div class="side-by-side">
          <div>
            <div class="toggle-row">
              <span class=${this._summary_1_use_attr ? "pwc-switch active" : "pwc-switch"} .value=${'summary_1_use_attr'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("use_attribute")}</span>
            </div>
          </div>
          ${this._summary_1_use_attr ? html`
            <ha-selector .hass=${this.hass} .entityId=${this._entity_summary_1} .configValue=${'summary_1_name_attr'} .value=${this._summary_1_name_attr}
              .selector=${{ attribute: { entity_id: this._entity_summary_1 } }} .required=${false}
              name="summary_1_name_attr" label=${this._t("attribute")} allow-custom-value
              @value-changed=${this._valueChangedPicker}>
            </ha-selector>` : html``}
        </div>` : html``}
      <ha-entity-picker .hass=${this.hass} .configValue=${'entity_forecast_min_1'} .value=${this._entity_forecast_min_1} .includeDomains=${['sensor', 'weather']} .entityFilter=${this._filterFor('entity_forecast_min_1')}
        name="entity_forecast_min_1" label=${this._t("entity_forecast_min_1")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
      </ha-entity-picker>
      <ha-entity-picker .hass=${this.hass} .configValue=${'entity_forecast_max_1'} .value=${this._entity_forecast_max_1} .includeDomains=${['sensor', 'weather']} .entityFilter=${this._filterFor('entity_forecast_max_1')}
        name="entity_forecast_max_1" label=${this._t("entity_forecast_max_1")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
      </ha-entity-picker>
      <ha-entity-picker .hass=${this.hass} .configValue=${'entity_pop_1'} .value=${this._entity_pop_1}  .includeDomains=${['sensor', 'weather']}
        name="entity_pop_1" label=${this._t("entity_pop_1")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
      </ha-entity-picker>
      <ha-entity-picker .hass=${this.hass} .configValue=${'entity_pos_1'} .value=${this._entity_pos_1}  .includeDomains=${['sensor', 'weather']} .entityFilter=${this._filterFor('entity_pos_1')}
        name="entity_pos_1" label=${this._t("entity_pos_1")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
      </ha-entity-picker>
      ${this._daily_forecast_layout === 'vertical' ? html`
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_extended_1'} .value=${this._entity_extended_1} .includeDomains=${['sensor', 'weather']}
          name="entity_extended_1" label=${this._t("entity_extended_1")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
        ${this._entity_extended_1 !== '' ? html`
          <div class="side-by-side">
            <div>
              <div class="toggle-row">
              <span class=${this._daily_extended_use_attr !== false ? "pwc-switch active" : "pwc-switch"} .value=${'daily_extended_use_attr'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("use_attribute")}</span>
            </div>
            </div>
            ${this._entity_extended_1 !== '' && this._daily_extended_use_attr === true ? html`
              <ha-selector .hass=${this.hass} .entityId=${this._entity_extended_1} .configValue=${'daily_extended_name_attr'} .value=${this._daily_extended_name_attr} .includeDomains=${['sensor']}
                .selector = ${{ attribute: { entity_id: this._entity_extended_1 } }} .required=${false}
                name="daily_extended_name_attr" label=${this._t("attribute")} allow-custom-value @value-changed=${this._valueChangedPicker}>
              </ha-selector>` : html``}
          </div>` : html``}
        <ha-entity-picker .hass=${this.hass} .configValue=${'entity_fire_danger_1'} .value=${this._entity_fire_danger_1} .includeDomains=${['sensor']}
          name="entity_fire_danger_1" label=${this._t("entity_fire_danger_1")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      ` : ``}
    `;
  }

  private _optionChartsEditor(): TemplateResult {
    return html`
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
            <span class=${this._option_show_temperature_chart === true ? "pwc-switch active" : "pwc-switch"} .value=${'option_show_temperature_chart'} @click=${this._toggleVisibility}></span>
            <span class="toggle-label">${this._t("show_temp_chart")}</span>
          </div>
        </div>
        <div>
          <div class="toggle-row">
            <span class=${this._option_show_precipitation_chart === true ? "pwc-switch active" : "pwc-switch"} .value=${'option_show_precipitation_chart'} @click=${this._toggleVisibility}></span>
            <span class="toggle-label">${this._t("show_precip_chart")}</span>
          </div>
        </div>
      </div>
      ${this._option_show_temperature_chart === true || this._option_show_precipitation_chart === true ? html`
      <!-- #73: the height on the left and, with the rain chart, the scale of the rain beside it; the height alone with the temperature only -->
      <div class="side-by-side">
        <div>
          <!-- #73: the height of the chart in px; empty is 75, as it was -->
          <ha-input type="number" min="40" max="1000" step="1" label=${this._t("chart_height")}
            .value=${this._config?.option_chart_height ?? ''}
            .configValue=${'option_chart_height'} @change=${this._valueChangedNumber}>
          </ha-input>
          <div class="help-text">${this._t("chart_height_hint")}${this._new()}</div>
        </div>
        ${this._option_show_precipitation_chart === true ? html`
        <div>
          <!-- #47: the bars against at least this much rain; empty is 10 mm or 0.4 in, 0 the wettest day -->
          <ha-input type="number" min="0" step="any" label=${this._t("precip_chart_min")}
            .value=${this._config?.option_precip_chart_min ?? ''}
            .configValue=${'option_precip_chart_min'} @change=${this._valueChangedNumber}>
          </ha-input>
          <div class="help-text">${this._t("precip_chart_min_hint")}</div>
        </div>` : html``}
      </div>` : html``}
    `;
  }




  // The parts of the pages of the editor, by topic (2.7). Each is the controls of a setting as they were in 2.6, moved and not rewritten; the keys do not change.

  private _ovComfort(): TemplateResult {
    return html`
      <div class="side-by-side">
        <div>
          <ha-entity-picker .hass=${this.hass} .configValue=${'entity_dew_point'} .value=${this._config?.entity_dew_point || ''} .includeDomains=${['sensor', 'weather']} .entityFilter=${this._filterFor('entity_dew_point')}
            name="entity_dew_point" label=${this._t("entity_dew_point")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
          </ha-entity-picker>
        </div>
        <div>
          <div class="toggle-row">
              <span class=${this._config?.option_show_comfort ? "pwc-switch active" : "pwc-switch"} .value=${'option_show_comfort'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("show_comfort")}</span>
            </div>
          <div class="help-text">${this._t("show_comfort_hint")}</div>
        </div>
      </div>
    `;
  }

  private _ovLayout(): TemplateResult {
    return html`
      <div class="side-by-side">
        <div class="full-width">
          <label class='mdc-label'>${this._t('condition_alignment')}</label>
          <select class='ha-select-compat' .configValue=${'forecast_text_alignment'} .value=${this._forecast_text_alignment} @change=${this._valueChanged}>
            <option value="">${this._t("opt_default")}</option>
            <option value="left">${this._t("align_left")}</option>
            <option value="center">${this._t("align_center")}</option>
            <option value="right">${this._t("align_right")}</option>
          </select>
        </div>
        <div>
          <label class='mdc-label'>${this._t('overview_layout')}</label>
          <select class='ha-select-compat' .configValue=${'overview_layout'} .value=${this._overview_layout} @change=${this._valueChanged}>
            <option value="">${this._t("opt_default")}</option>
            <option value="complete">${this._t("opt_complete")}</option>
            <option value="observations">${this._t("opt_observations")}</option>
            <option value="forecast">${this._t("opt_forecast")}</option>
            <option value="title only">${this._t("opt_title_only")}</option>
          </select>
        </div>
        </div>
    `;
  }

  private _ovDecimals(): TemplateResult {
    return html`
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
              <span class=${this._option_show_overview_decimals !== false ? "pwc-switch active" : "pwc-switch"} .value=${'option_show_overview_decimals'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("show_temp_decimals")}</span>
            </div>
        </div>
        <div>
          <div class="toggle-row">
              <span class=${this._option_show_overview_separator !== false ? "pwc-switch active" : "pwc-switch"} .value=${'option_show_overview_separator'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("show_separator")}</span>
            </div>
        </div>
      </div>
    `;
  }

  private _lfSwitch(): TemplateResult {
    return html`
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
              <span class=${this._config?.option_local_forecast ? "pwc-switch active" : "pwc-switch"} .value=${'option_local_forecast'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("local_forecast")}</span>
            </div>
        </div>
        ${this._config?.option_local_forecast === true ? html`
        <div>
          <div class="toggle-row">
              <span class=${this._config?.option_local_forecast_verbose ? "pwc-switch active" : "pwc-switch"} .value=${'option_local_forecast_verbose'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("local_forecast_verbose")}</span>
            </div>
        </div>` : html`<div></div>`}
      </div>
    `;
  }

  private _lfDetails(): TemplateResult {
    return html`
      ${this._config?.option_local_forecast === true ? html`
      <div class="side-by-side">
        <div>
          <label class='mdc-label'>${this._t('forecast_algorithm')}</label>
          <select class='ha-select-compat' .configValue=${'option_forecast_algorithm'} .value=${this._option_forecast_algorithm} @change=${this._valueChanged}>
            <option value="zambretti">Zambretti (1915)</option>
            <option value="sager">Sager Weathercaster (1942)</option>
          </select>
          <div class="help-text">${this._t('forecast_algorithm_hint')}</div>
        </div>
        <div>
          ${this._config?.option_forecast_algorithm === 'sager' ? html`
          <ha-entity-picker .hass=${this.hass} .configValue=${'entity_wind_bearing_6h'} .value=${this._config?.entity_wind_bearing_6h || ''} .includeDomains=${['sensor']} .entityFilter=${this._filterFor('entity_wind_bearing_6h')}
            name="entity_wind_bearing_6h" label=${this._t("entity_wind_bearing_6h")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
          </ha-entity-picker>
          <div class="help-text">${this._t("entity_wind_bearing_6h_hint")}</div>` : html``}
        </div>
      </div>
      <div class="side-by-side">
        <div>
          <ha-input type="number" label=${this._t("forecast_altitude")} .value=${this._config?.option_forecast_altitude ?? ''} .configValue=${'option_forecast_altitude'} @input=${this._valueChangedNumber}>
          </ha-input>
          <div class="help-text">${WeatherCardEditor._sentence(this._t("forecast_altitude_hint"))} ${this._t("forecast_altitude_relative")}</div>
          ${this._haElevationOffer()}
        </div>
        <div>
          <ha-input type="number" label=${this._t("trend_window")} .value=${this._config?.option_trend_window_hours ?? ''} .configValue=${'option_trend_window_hours'} @input=${this._valueChangedNumber}>
          </ha-input>
          <div class="help-text">${this._t("trend_window_hint")}</div>
        </div>
      </div>` : html``}
    `;
  }

  private _numTempPressure(): TemplateResult {
    return html`
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
              <span class=${this._option_today_temperature_decimals !== false ? "pwc-switch active" : "pwc-switch"} .value=${'option_today_temperature_decimals'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("today_temp_decimals")}</span>
            </div>
        </div>
        <div>
          <label class='mdc-label'>${this._t('pressure_decimals')}</label>
          <select class='ha-select-compat' .configValue=${'option_pressure_decimals'} .value=${this._option_pressure_decimals !== null ? String(this._option_pressure_decimals) : ''} @change=${this._valueChanged}>
            <option value="">${this._t("opt_default")}</option>
            <option value="0">0</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
          </select>
        </div>
      </div>
    `;
  }

  private _numWind(): TemplateResult {
    return html`
      <div class="side-by-side">
        <div>
          <label class='mdc-label'>${this._t('wind_decimals')}</label>
          <select class='ha-select-compat' .configValue=${'option_wind_decimals'} .value=${this._option_wind_decimals !== null ? String(this._option_wind_decimals) : ''} @change=${this._valueChanged}>
            <option value="">${this._t("opt_default")}</option>
            <option value="0">0</option>
            <option value="1">1</option>
            <option value="2">2</option>
          </select>
          <div class="help-text">${this._t('wind_decimals_hint')}</div>
        </div>
        <div></div>
      </div>
    `;
  }

  private _numAir(): TemplateResult {
    if (!this._config?.entity_pm25 && !this._config?.entity_pm10) return html``;
    return html`
      <div class="toggle-row">
        <span class=${this._config?.option_air_decimals === true ? "pwc-switch active" : "pwc-switch"} .value=${'option_air_decimals'} @click=${this._toggleVisibility}></span>
        <span class="toggle-label">${this._t("air_decimals")}</span>
      </div>
    `;
  }

  private _numRainForecast(): TemplateResult {
    return html`
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
              <span class=${this._option_today_rainfall_decimals !== false ? "pwc-switch active" : "pwc-switch"} .value=${'option_today_rainfall_decimals'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("today_rain_decimals")}</span>
            </div>
        </div>
        <div>
          <div class="toggle-row">
              <span class=${this._option_forecast_decimals !== false ? "pwc-switch active" : "pwc-switch"} .value=${'option_forecast_decimals'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("forecast_temp_decimals")}</span>
            </div>
        </div>
      </div>
    `;
  }

  private _dailyPopWind(): TemplateResult {
    return html`
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
              <span class=${this._option_show_forecast_pop !== false ? "pwc-switch active" : "pwc-switch"} .value=${'option_show_forecast_pop'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("show_forecast_pop")}</span>
            </div>
        </div>
        <div>
          <div class="toggle-row">
              <span class=${this._option_show_forecast_wind === true ? "pwc-switch active" : "pwc-switch"} .value=${'option_show_forecast_wind'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("show_forecast_wind")}</span>
            </div>
        </div>
      </div>
    `;
  }



  private _readArrowMoon(): TemplateResult {
    return html`
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
              <span class=${this._config?.option_wind_bearing_icon ? "pwc-switch active" : "pwc-switch"} .value=${'option_wind_bearing_icon'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("wind_bearing_icon")}</span>
            </div>
        </div>
        <div>
          <div class="toggle-row">
              <span class=${this._config?.option_moon_icon_only ? "pwc-switch active" : "pwc-switch"} .value=${'option_moon_icon_only'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("moon_icon_only")}</span>
            </div>
        </div>
      </div>
    `;
  }

  private _readGustTap(): TemplateResult {
    return html`
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
              <span class=${this._option_show_gust_in_wind !== false ? "pwc-switch active" : "pwc-switch"} .value=${'option_show_gust_in_wind'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("show_gust_in_wind")}</span>
            </div>
        </div>
        <div>
          <div class="toggle-row">
              <span class=${this._config?.option_slot_tap_more_info !== false ? "pwc-switch active" : "pwc-switch"} .value=${'option_slot_tap_more_info'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("slot_tap_more_info")}</span>
            </div>
        </div>
      </div>
    `;
  }


  private _dailyLayoutDays(): TemplateResult {
    return html`
      <div class="side-by-side">
        <div>
          <label class='mdc-label'>${this._t('daily_forecast_layout')}</label>
          <select class='ha-select-compat' .configValue=${'daily_forecast_layout'} .value=${this._daily_forecast_layout} @change=${this._valueChanged}>
            <option value="">${this._t("opt_default")}</option>
            <option value="horizontal">${this._t("opt_horizontal")}</option>
            <option value="vertical">${this._t("opt_vertical")}</option>
          </select>
        </div>
        <div>
          <label class='mdc-label'>${this._t('daily_forecast_days')}</label>
        <select class='ha-select-compat' .configValue=${'daily_forecast_days'} .value=${this._daily_forecast_days !== null ? String(this._daily_forecast_days) : ''} @change=${this._valueChanged}>
          <option value="">${this._t("opt_default")}</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          ${this._daily_forecast_layout === 'vertical' ? html`
            <option value="6">6</option>
            <option value="7">7</option>` : html``}
        </select>
        </div>
      </div>
    `;
  }

  private _dailyExtendedDays(): TemplateResult {
    return html`
      ${this._daily_forecast_layout === 'vertical' ? html`
      <div class="side-by-side">
        <div>
          <label class='mdc-label'>${this._t('daily_extended_days')}</label>
          <select class='ha-select-compat' .configValue=${'daily_extended_forecast_days'} @change=${this._valueChangedNumber}>
          <option value="">${this._t("opt_default")}</option>
          <option value="0">0</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
          <option value="7">7</option>
        </select>
        </div>
        <div></div>
      </div>` : html``}
    `;
  }

  private _dailyTooltipsToday(): TemplateResult {
    return html`
        <div class="side-by-side">
          <div>
            ${this._daily_forecast_layout !== 'vertical' ? html`
              <div class="toggle-row">
              <span class=${this._option_tooltips !== false ? "pwc-switch active" : "pwc-switch"} .value=${'option_tooltips'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("forecast_tooltips")}</span>
            </div>` : html``}
          </div>
          <div>
            <div class="toggle-row">
              <span class=${this._option_show_current_day === true ? "pwc-switch active" : "pwc-switch"} .value=${'option_show_current_day'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("include_today")}</span>
            </div>
          </div>
        </div>
    `;
  }

  private _dailyDate(): TemplateResult {
    return html`
        <div class="side-by-side">
          <div>
            <div class="toggle-row">
              <span class=${this._config?.option_daily_forecast_date === true ? "pwc-switch active" : "pwc-switch"} .value=${'option_daily_forecast_date'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("daily_forecast_date")}</span>
            </div>
          </div>
          </div>
    `;
  }

  private _fireColourSlots(): TemplateResult {
    return html`
      <div class="side-by-side">
        <div>
          ${this._config?.entity_fire_danger ? html`
          <div class="toggle-row">
              <span class=${this._option_color_fire_danger !== false ? "pwc-switch active" : "pwc-switch"} .value=${'option_color_fire_danger'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("colour_fire_danger_slots")}</span>
            </div>` : html`
          <div class="toggle-row disabled">
              <span class=${this._option_color_fire_danger !== false ? "pwc-switch active" : "pwc-switch"} .value=${'option_color_fire_danger'}></span>
              <span class="toggle-label">${this._t("colour_fire_danger_slots")}</span>
            </div>
          <div class="help-text">${this._t("choose_fire_danger_first")}</div>`}
        </div>
        <div></div>
      </div>
    `;
  }

  private _fireColourDaily(): TemplateResult {
    return html`
        ${this._daily_forecast_layout === 'vertical' ? this._fireColourDailyRow() : html``}
    `;
  }

  private _fireColourDailyRow(): TemplateResult {
    return html`
      <div class="side-by-side">
        <div>
          ${this._config?.entity_fire_danger_1 ? html`
          <div class="toggle-row">
              <span class=${this._option_daily_color_fire_danger !== false ? "pwc-switch active" : "pwc-switch"} .value=${'option_daily_color_fire_danger'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("colour_fire_danger_daily")}</span>
            </div>` : html`
          <div class="toggle-row disabled">
              <span class=${this._option_daily_color_fire_danger !== false ? "pwc-switch active" : "pwc-switch"} .value=${'option_daily_color_fire_danger'}></span>
              <span class="toggle-label">${this._t("colour_fire_danger_daily")}</span>
            </div>
          <div class="help-text">${this._t("choose_fire_danger_first")}</div>`}
        </div>
        <div></div>
      </div>
    `;
  }

  private _cardTitles(): TemplateResult {
    return html`
      <ha-input label=${this._t("card_title_1")} .value=${this._text_card_title} .configValue=${'text_card_title'}
        @input=${this._valueChanged}>
      </ha-input>
      <ha-input label=${this._t("card_title_2")} .value=${this._text_card_title_2} .configValue=${'text_card_title_2'}
        @input=${this._valueChanged}>
      </ha-input>
    `;
  }

  private _cardTimeLocale(): TemplateResult {
    return html`
      <div class="side-by-side">
        <div>
          <label class='mdc-label'>${this._t('time_format')}</label>
          <select class='ha-select-compat' .configValue=${'option_time_format'} .value=${this._option_time_format ?? ''} @change=${this._valueChanged}>
            <option value="">${this._t("opt_default")}</option>
            <option value="system">${this._t("opt_system")}</option>
            <option value="12hour">${this._t("opt_12hour")}</option>
            <option value="24hour">${this._t("opt_24hour")}</option>
          </select>
        </div>
        <div>
        <label class='mdc-label'>${this._t('locale')}</label>
        <select class='ha-select-compat' .configValue=${'option_locale'} .value=${this._option_locale} @change=${this._valueChanged}>
          <option value="">${this._t("opt_locale_auto")}</option>
          <option value="bg">🇧🇬 Български</option>
          <option value="cs">🇨🇿 Čeština</option>
          <option value="da">🇩🇰 Dansk</option>
          <option value="de">🇩🇪 Deutsch</option>
          <option value="en">🇬🇧 English</option>
          <option value="es">🇪🇸 Español</option>
          <option value="fr">🇫🇷 Français</option>
          <option value="he">🇮🇱 עברית</option>
          <option value="it">🇮🇹 Italiano</option>
          <option value="nl">🇳🇱 Nederlands</option>
          <option value="pl">🇵🇱 Polski</option>
          <option value="sr">🇷🇸 Српски</option>
          <option value="sr-Latn">🇷🇸 Srpski</option>
          <option value="ru">🇷🇺 Русский</option>
          <option value="ua">🇺🇦 Українська</option>
        </select>
        </div>
      </div>
    `;
  }

  private _editorAllEntities(): TemplateResult {
    return html`
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
            <span class=${this._config?.option_editor_all_entities ? "pwc-switch active" : "pwc-switch"} .value=${'option_editor_all_entities'} @click=${this._toggleVisibility}></span>
            <span class="toggle-label">${this._t("all_entities")}</span>
          </div>
          <div class="help-text">${this._t("all_entities_hint")}</div>
        </div>
      </div>
    `;
  }

  private _skyPyranometer(): TemplateResult {
    return html`
      <div class="side-by-side">
        <div>
          <ha-entity-picker .hass=${this.hass} .configValue=${'entity_solar_radiation'} .value=${this._config?.entity_solar_radiation || ''} .includeDomains=${['sensor']} .entityFilter=${this._filterFor('entity_solar_radiation')}
            name="entity_solar_radiation" label=${this._t("entity_solar_radiation")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
          </ha-entity-picker>
          <div class="help-text">${this._t("entity_solar_radiation_hint")}</div>
        </div>
        <div>
          <ha-entity-picker .hass=${this.hass} .configValue=${'entity_cloud_cover'} .value=${this._config?.entity_cloud_cover || ''} .includeDomains=${['sensor', 'weather']} .entityFilter=${this._cloudCoverFilter}
            name="entity_cloud_cover" label=${this._t("entity_cloud_cover")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
          </ha-entity-picker>
        </div>
      </div>
    `;
  }

  private _skyRain(): TemplateResult {
    return html`
      <div class="side-by-side">
        <div>
          <ha-entity-picker .hass=${this.hass} .configValue=${'entity_rain_rate'} .value=${this._config?.entity_rain_rate || ''} .includeDomains=${['sensor']} .entityFilter=${this._filterFor('entity_rain_rate')}
            name="entity_rain_rate" label=${this._t("entity_rain_rate")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
          </ha-entity-picker>
          <div class="help-text">${this._t("entity_rain_rate_hint")}</div>
        </div>
        <div></div>
      </div>
    `;
  }

  private _skyElevations(): TemplateResult {
    return html`
      ${this._config?.entity_solar_radiation ? html`
      <div class="side-by-side">
        <div>
          <ha-input type="number" label=${this._t("cloud_min_elevation_am")}
            .value=${this._config?.option_cloud_min_elevation_am ?? ''}
            .configValue=${'option_cloud_min_elevation_am'} @change=${this._valueChangedNumber}>
          </ha-input>
        </div>
        <div>
          <ha-input type="number" label=${this._t("cloud_min_elevation_pm")}
            .value=${this._config?.option_cloud_min_elevation_pm ?? ''}
            .configValue=${'option_cloud_min_elevation_pm'} @change=${this._valueChangedNumber}>
          </ha-input>
        </div>
      </div>
      <div class="side-by-side full-width">
        <div class="full-width"><div class="help-text">${this._t("cloud_min_elevation_hint")}</div></div>
      </div>
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
              <span class=${this._config?.option_cloud_overrides_icon ? "pwc-switch active" : "pwc-switch"} .value=${'option_cloud_overrides_icon'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("cloud_overrides_icon")}</span>
            </div>
          <div class="help-text">${this._t("cloud_overrides_icon_hint")}</div>
        </div>
        <div>
          <div class="toggle-row">
              <span class=${this._config?.option_cloud_cover_oktas ? "pwc-switch active" : "pwc-switch"} .value=${'option_cloud_cover_oktas'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("cloud_cover_oktas")}</span>
            </div>
        </div>
      </div>` : html``}
    `;
  }

  private _interactions(): TemplateResult {
    return html`
      <hui-action-editor data-key="tap_action"
        .label=${this._t("tap_action")}
        .hass=${this.hass}
        .config=${this._tap_action}
        .actions=${["more-info","toggle","navigate","url","call-service","assist","none"]}
        @value-changed=${(ev) => this._valueChangedAction('tap_action', ev)}>
      </hui-action-editor>
      <hui-action-editor data-key="hold_action"
        .label=${this._t("hold_action")}
        .hass=${this.hass}
        .config=${this._hold_action}
        .actions=${["more-info","toggle","navigate","url","call-service","assist","none"]}
        @value-changed=${(ev) => this._valueChangedAction('hold_action', ev)}>
      </hui-action-editor>
      <hui-action-editor data-key="double_tap_action"
        .label=${this._t("double_tap_action")}
        .hass=${this.hass}
        .config=${this._double_tap_action}
        .actions=${["more-info","toggle","navigate","url","call-service","assist","none"]}
        @value-changed=${(ev) => this._valueChangedAction('double_tap_action', ev)}>
      </hui-action-editor>
    `;
  }

  // A choice made by pressing a picture: the button carries configValue and value, as a select does, and the click may land on the picture in it.
  private _pick(ev: Event): void {
    this._valueChanged({ target: ev.currentTarget });
  }

  // The partly cloudy day of each pack, for its button: the built-in ones from their modules, the others from where the card takes them.
  private _packPicture(pack: string): string | null {
    const base = (() => { const u = import.meta.url.split('?')[0]; return u.substring(0, u.lastIndexOf('/') + 1); })();
    const own = (file: string) => iconData(base, file, CARD_VERSION, () => this.requestUpdate()) ?? '';
    switch (pack) {
      case 'default': return own(this._option_static_icons === true ? 's-cloudy-2-day.svg' : 'a-cloudy-2-day.svg');
      case 'photoreal': return own('p-partlycloudy-day.webp');
      case 'meteocons-fill': return 'https://cdn.jsdelivr.net/gh/basmilius/weather-icons/production/fill/all/partly-cloudy-day.svg';
      case 'meteocons-line': return 'https://cdn.jsdelivr.net/gh/basmilius/weather-icons/production/line/all/partly-cloudy-day.svg';
      case 'ha-official': return 'https://cdn.jsdelivr.net/gh/scinos/lovelace-weather-icons@main/svg/partlycloudy.svg';
      default: return null;
    }
  }

  private static readonly _PACKS: [string, string][] = [
    ['default', ''], ['photoreal', 'Photoreal'], ['meteocons-fill', 'Meteocons Fill'], ['meteocons-line', 'Meteocons Line'],
    ['ha-official', 'Home Assistant'], ['custom', ''],
  ];

  // The height of the home that Home Assistant knows, offered beside an empty station altitude, taken with one press (#46). Never filled in on
  // its own: with a barometer that already gives the relative pressure, a height would correct it twice, and fair weather would read as a storm.
  // a hint written as a phrase gets its full stop when a second sentence follows it
  private static _sentence(text: string): string {
    return /[.!?։。…]$/.test(text.trim()) ? text : `${text.trim()}.`;
  }

  private _haElevationOffer(): TemplateResult {
    const set = Number(this._config?.option_forecast_altitude);
    const ha = Number((this.hass?.config as { elevation?: number } | undefined)?.elevation);
    if ((isFinite(set) && set > 0) || !isFinite(ha) || ha <= 0) return html``;
    const n = Math.round(ha);
    return html`<button class="offer" .configValue=${'option_forecast_altitude'} .value=${n}
      @click=${(ev: Event) => this._valueChangedNumber({ target: ev.currentTarget })}>${this._t('forecast_altitude_use_ha').replace('{n}', String(n))}</button>${this._new()}`;
  }

  private _apIconPack(): TemplateResult {
    // wcc-2 went in 2.7 and is drawn as the default pack: it is shown as that
    const chosen = this._icon_pack === 'wcc-2' ? 'default' : (this._icon_pack || 'default');
    return html`
      <label class="label">${this._t("icon_pack")}</label>
      <div class="picker picker-packs" role="group" aria-label=${this._t("icon_pack")}>
        ${WeatherCardEditor._PACKS.map(([pack, name]) => {
          const picture = this._packPicture(pack);
          const label = pack === 'default' ? this._t('opt_default') : pack === 'custom' ? this._t('icon_path') : name;
          return html`
          <button class="pick${chosen === pack ? ' chosen' : ''}" aria-pressed=${chosen === pack ? 'true' : 'false'} title=${label}
            .configValue=${'icon_pack'} .value=${pack} @click=${this._pick}>
            ${picture !== null
              ? html`<img src=${picture} alt="" @error=${(e: Event) => ((e.currentTarget as HTMLElement).style.visibility = 'hidden')}>`
              : html`<ha-icon icon="mdi:folder-image"></ha-icon>`}
            <span>${label}${pack === 'photoreal' ? this._new() : ''}</span>
          </button>`;
        })}
      </div>
      ${this._icon_pack === 'custom' ? html`
      <div class="side-by-side">
        <div class="full-width">
          <ha-input .label=${this._t("icon_path")} .value=${this._icon_pack_path}
            .configValue=${'icon_pack_path'} @change=${this._valueChanged}>
          </ha-input>
          <div class="help-text">${this._t("icon_path_hint")}</div>
        </div>
      </div>` : html``}
    `;
  }

  private _apStaticCompact(): TemplateResult {
    return html`
      <div class="side-by-side">
        <div>
          <!-- the static icons are of the default pack: greyed, and no click, with any other, as the colours of the fire danger are without its entity -->
          <div class="toggle-row${['default', 'wcc-2'].includes(this._icon_pack || 'default') ? '' : ' disabled'}">
              ${['default', 'wcc-2'].includes(this._icon_pack || 'default')
                ? html`<span class=${this._option_static_icons !== false ? "pwc-switch active" : "pwc-switch"} .value=${'option_static_icons'} @click=${this._toggleVisibility}></span>`
                : html`<span class=${this._option_static_icons !== false ? "pwc-switch active" : "pwc-switch"} .value=${'option_static_icons'} aria-disabled="true"></span>`}
              <span class="toggle-label">${this._t("show_static_icons")}</span>
          </div>
        </div>
        <div>
          <div class="toggle-row">
              <span class=${this._config?.option_compact_slots ? "pwc-switch active" : "pwc-switch"} .value=${'option_compact_slots'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("compact_slots")}</span>
            </div>
        </div>
      </div>
    `;
  }

  private _apSunIcon(): TemplateResult {
    return html`
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
              <span class=${this._config?.option_sun_overrides_icon !== false ? "pwc-switch active" : "pwc-switch"} .value=${'option_sun_overrides_icon'} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("sun_overrides_icon")}</span>
            </div>
        </div>
        <div></div>
      </div>
    `;
  }

  // A small dark card for each setting of the effects: nothing, a little cloud, and cloud, rain and stars.
  private static _effectsPicture(level: string): TemplateResult {
    return html`<svg viewBox="0 0 140 86" aria-hidden="true">
      <rect width="140" height="86" rx="8" fill="#151a22"></rect>
      ${level === 'subtle' ? svg`<ellipse cx="62" cy="24" rx="26" ry="9" fill="#fff" opacity="0.1"></ellipse><ellipse cx="110" cy="62" rx="30" ry="9" fill="#fff" opacity="0.08"></ellipse>` : ''}
      ${level === 'full' ? svg`<circle cx="60" cy="12" r="1" fill="#fff" opacity=".8"></circle><circle cx="92" cy="9" r="1.1" fill="#fff" opacity=".7"></circle><circle cx="128" cy="20" r="1" fill="#fff" opacity=".6"></circle>
        <ellipse cx="58" cy="26" rx="30" ry="10" fill="#cfd8e6" opacity="0.22"></ellipse><ellipse cx="100" cy="58" rx="36" ry="11" fill="#cfd8e6" opacity="0.18"></ellipse>
        <g stroke="#9fc4ff" stroke-width="1.4" stroke-linecap="round" opacity=".7"><path d="M40 50l-3 8M56 56l-3 8M72 48l-3 8M88 60l-3 8M118 46l-3 8"></path></g>` : ''}
      <circle cx="26" cy="30" r="10" fill="#f6c453"></circle>
    </svg>`;
  }

  private _apEffects(): TemplateResult {
    const level = this._option_effects;
    const area = this._option_effects_area;
    return html`
      <div class="picker picker-effects" role="group" aria-label=${this._t("effects")}>
        ${['off', 'subtle', 'full'].map((v) => html`
          <button class="pick${level === v ? ' chosen' : ''}" aria-pressed=${level === v ? 'true' : 'false'}
            .configValue=${'option_effects'} .value=${v} @click=${this._pick}>
            ${WeatherCardEditor._effectsPicture(v)}<span>${this._t(`effects_${v}`)}</span>
          </button>`)}
      </div>
      <label class="label">${this._t("effects_area")}${this._new()}</label>
      <div class="segmented" role="group" aria-label=${this._t("effects_area")}>
        ${['overview', 'card'].map((v) => html`
          <button class="seg${area === v ? ' chosen' : ''}" aria-pressed=${area === v ? 'true' : 'false'}
            .configValue=${'option_effects_area'} .value=${v} @click=${this._pick}>${this._t(`effects_area_${v}`)}</button>`)}
      </div>
      <div class="help-text">${this._t("effects_hint")}</div>
    `;
  }

  private _warnStyle(): TemplateResult {
    const style = this._option_warning_style;
    const bolt = svg`<path d="M13 2 4 14h6l-1 8 9-12h-6z"></path>`;
    const icon = (c: string) => html`<svg viewBox="0 0 24 24" fill="none" stroke=${c} stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${bolt}</svg>`;
    return html`
      <label class="label">${this._t("warning_style")}${this._new()}</label>
      <div class="picker picker-warnings" role="group" aria-label=${this._t("warning_style")}>
        <button class="pick${style === 'soft' ? ' chosen' : ''}" aria-pressed=${style === 'soft' ? 'true' : 'false'}
          .configValue=${'option_warning_style'} .value=${'soft'} @click=${this._pick}>
          <span class="ws soft-bar">${icon('#ffb74d')}22 km</span>
          <span class="ws soft-pill">${icon('#ffd54f')}41 km</span>
          <span>${this._t("warning_style_soft")}</span>
        </button>
        <button class="pick${style === 'classic' ? ' chosen' : ''}" aria-pressed=${style === 'classic' ? 'true' : 'false'}
          .configValue=${'option_warning_style'} .value=${'classic'} @click=${this._pick}>
          <span class="ws classic-bar orange">${icon('#ff9800')}22 km</span>
          <span class="ws classic-bar yellow">${icon('#ffc107')}41 km</span>
          <span>${this._t("warning_style_classic")}</span>
        </button>
      </div>
    `;
  }

  private _lfPressure(): TemplateResult {
    return html`
      <div class="side-by-side">
        <div>
          <ha-entity-picker .hass=${this.hass} .configValue=${'entity_pressure'} .value=${this._entity_pressure} .includeDomains=${['sensor', 'weather']} .entityFilter=${this._filterFor('entity_pressure')}
            name="entity_pressure" label=${this._t("entity_pressure")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
          </ha-entity-picker>
        </div>
        <div>
          <ha-entity-picker .hass=${this.hass} .configValue=${'entity_pressure_trend'} .value=${this._entity_pressure_trend} .includeDomains=${['sensor', 'binary_sensor']}
            name="entity_pressure_trend" label=${this._t("entity_pressure_trend")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
          </ha-entity-picker>
        </div>
      </div>
    `;
  }


  // The pages. A section has one page, for where its data come from; everything else is on five pages by topic.
  private _pageOverview(): TemplateResult {
    return html`${this._sectionOverviewEditor()}${this._ovComfort()}`;
  }

  private _pageDailyForecast(): TemplateResult {
    return html`
      ${this._sectionDailyForecastEditor()}
      <div class="group-heading">${this._t("group_days")}</div>
      ${this._dailyLayoutDays()}${this._dailyExtendedDays()}${this._dailyTooltipsToday()}${this._dailyDate()}${this._dailyPopWind()}
    `;
  }

  private _topicAppearance(): TemplateResult {
    return html`
      <div class="group-heading">${this._t("group_icons")}</div>
      ${this._apIconPack()}${this._apStaticCompact()}${this._apSunIcon()}
      <div class="group-heading">${this._t("group_effects")}${this._new()}</div>
      ${this._apEffects()}
      <div class="group-heading">${this._t("group_overview")}</div>
      ${this._ovLayout()}${this._ovDecimals()}
      <div class="group-heading">${this._t("group_numbers")}</div>
      ${this._numTempPressure()}${this._numWind()}${this._numRainForecast()}${this._numAir()}
      <div class="group-heading">${this._t("group_readings")}</div>
      ${this._readGustTap()}${this._readArrowMoon()}
    `;
  }

  private _topicWarnings(): TemplateResult {
    return html`
      ${this._sectionWarningsEditor()}
      ${this._airWarning()}
      ${this._warnStyle()}
      <div class="group-heading">${this._t("group_fire_danger")}</div>
      ${this._fireColourSlots()}${this._fireColourDaily()}
    `;
  }

  // the row in the warnings when the air is poor (#42), offered once a sensor of particulates is chosen
  private _airWarning(): TemplateResult {
    if (!this._config?.entity_pm25 && !this._config?.entity_pm10) return html``;
    // only on a card that shows its warnings: with the section switched off the switch did nothing (my review of 2.7). The editor puts every
    // section in section_order, so the switch of the section is what says whether the card has it.
    if (this._config?.show_section_warnings === false) return html``;
    return html`
      <div class="toggle-row">
        <span class=${this._config?.option_air_warning !== false ? "pwc-switch active" : "pwc-switch"} .value=${'option_air_warning'} @click=${this._toggleVisibility}></span>
        <span class="toggle-label">${this._t("air_warning")}${this._new()}</span>
      </div>
      <div class="help-text">${this._t("air_warning_hint")}</div>
    `;
  }

  private _topicSky(): TemplateResult {
    return html`${this._skyPyranometer()}${this._skyElevations()}${this._skyRain()}`;
  }

  private _topicLocalForecast(): TemplateResult {
    return html`
      ${this._lfSwitch()}${this._lfDetails()}
      <div class="group-heading">${this._t("group_barometer")}</div>
      ${this._lfPressure()}
    `;
  }

  private _topicCard(): TemplateResult {
    return html`${this._cardTitles()}${this._cardTimeLocale()}${this._editorAllEntities()}`;
  }

  // The pages of the editor, each with its title. The names of 2.6 still lead somewhere, to where their settings went.
  private static readonly _PAGE_ALIASES: Record<string, string> = {
    option_overview: 'section_overview', section_warnings: 'topic_warnings', option_slots: 'topic_appearance', option_daily_forecast: 'section_daily_forecast',
    option_charts: 'section_charts', option_hourly_forecast: 'section_hourly_forecast', option_global_options: 'topic_card', option_appearance: 'topic_appearance',
  };

  private _renderSubElementEditor(): TemplateResult {
    const pages: Record<string, [string, () => TemplateResult]> = {
      section_overview: ['overview_section', () => this._pageOverview()],
      section_slots: ['slots_section', () => this._sectionSlotsEditor()],
      section_daily_forecast: ['daily_forecast_section', () => this._pageDailyForecast()],
      section_hourly_forecast: ['hourly_heading', () => this._hourlyForecastOptions()],
      section_charts: ['charts_section', () => this._optionChartsEditor()],
      section_extended: ['extended_section', () => this._sectionExtendedEditor()],
      topic_appearance: ['topic_appearance', () => this._topicAppearance()],
      topic_warnings: ['topic_warnings', () => this._topicWarnings()],
      topic_sky: ['topic_sky', () => this._topicSky()],
      topic_local_forecast: ['topic_local_forecast', () => this._topicLocalForecast()],
      topic_card: ['topic_card', () => this._topicCard()],
    };
    const id = this._subElementEditor ?? '';
    const page = pages[WeatherCardEditor._PAGE_ALIASES[id] ?? id];
    if (!page) return html``;
    return html`
      <div class="header">
        <div class="back-title">
          <!-- Home Assistant's own button, as the arrows of the rows: the MWC elements are leaving its frontend -->
          <ha-icon-button class="back-button" .path=${mdiArrowLeft} .label=${this.hass?.localize?.('ui.common.back') || 'Back'}
            @click=${this._goBack}>
          </ha-icon-button>
          <span class="page-title">${this._t(page[0])}</span>
        </div>
      </div>
      ${page[1]()}
    `;
  }

  // What the picker of the cloud cover entity offers: a weather entity that gives a cloud cover, and a sensor in per cent. Not every sensor and every
  // weather entity of a house (this one has more than a thousand sensors): the card reads the sky from the attribute cloud_coverage of a weather entity, or from the
  // state of a sensor in per cent. A battery, a humidity and a moisture are in per cent too and are not a sky. Among the sensors in per cent, the ones that are
  // named for a sky (cloud, overcast, sky, облачност, bewölkung, nuages...) come alone when the house has any, and not its processors and its disks; a house that has none is
  // offered every sensor in per cent, so that nothing is hidden from it. Anything else can still be typed in.
  private static readonly _SKY_NAME = /cloud|overcast|\bsky\b|облач|облак|небе|покритост|bew[oö]lk|wolk|nuage|n[ée]bul|\bnub|nuvol|zachmurz|chmur|obla[cč]|zatažen|хмар|skyd[aæ]k/i;
  private _skyMemo?: { states: unknown; any: boolean };

  private static _isPercentSensor(entity: { entity_id: string; attributes?: Record<string, unknown> }): boolean {
    if (!entity.entity_id.startsWith('sensor.')) return false;
    const attrs = entity.attributes ?? {};
    if (attrs.unit_of_measurement !== '%') return false;
    return !['battery', 'humidity', 'moisture', 'power_factor', 'signal_strength'].includes(String(attrs.device_class ?? ''));
  }

  private static _namedForSky(entity: { entity_id: string; attributes?: Record<string, unknown> }): boolean {
    // the identifier's dots and underscores are spaces, so that a sky is a word in it as it is in a name
    const text = `${entity.entity_id} ${String(entity.attributes?.friendly_name ?? '')}`.replace(/[._]/g, ' ');
    return WeatherCardEditor._SKY_NAME.test(text);
  }

  // Whether the house has a sensor in per cent that is named for a sky: worked out once for each state of the house, not for each entity of the list.
  private _houseHasSkySensors(): boolean {
    const states = this.hass?.states as Record<string, { entity_id: string; attributes?: Record<string, unknown> }> | undefined;
    if (this._skyMemo && this._skyMemo.states === states) return this._skyMemo.any;
    const any = !!states && Object.values(states).some((e) => WeatherCardEditor._isPercentSensor(e) && WeatherCardEditor._namedForSky(e));
    this._skyMemo = { states, any };
    return any;
  }

  private _cloudCoverFilter = (entity: { entity_id: string; attributes?: Record<string, unknown> }): boolean => {
    if (entity.entity_id.startsWith('weather.')) return typeof entity.attributes?.cloud_coverage === 'number';
    if (!WeatherCardEditor._isPercentSensor(entity)) return false;
    return !this._houseHasSkySensors() || WeatherCardEditor._namedForSky(entity);
  };

  // The pickers of the first batch (the temperatures, the humidity, the pressure and the wind) offer what a field can read, and not every sensor of the house (this one has more than
  // a thousand): a sensor by what it says it is, its device class or its unit, and a weather entity by the attribute that the field reads. A house that has no sensor that fits a field is
  // offered every sensor, so that nothing is hidden from it; a switch in the global options turns the narrowing off; and anything else can still be typed in.
  private static readonly _TEMPERATURE_UNITS = ['\u00b0C', '\u00b0F', 'K'];
  private static readonly _PRESSURE_UNITS = ['hPa', 'mbar', 'kPa', 'Pa', 'bar', 'cbar', 'mmHg', 'inHg', 'psi'];
  private static readonly _SPEED_UNITS = ['km/h', 'm/s', 'mph', 'kn', 'ft/s', 'Beaufort', 'bft'];
  private static readonly _LIGHTNING_NAME = /lightning|blitz|strike|thunder|мълни|светкав|гроза|foudre|orage|rayo|fulmin|bliksem|piorun|blesk|blixt|lyn/i;
  private static readonly _HUMIDITY_NAME = /humid|влаж|feuchte|humedad|umidit|vochtig|wilgot|vlhk|fugt|вологість|vla[zž]n/i;
  private static readonly _PICKER_RULES: Record<string, PickerRule> = (() => {
    const temperature = { classes: ['temperature'], units: WeatherCardEditor._TEMPERATURE_UNITS };
    const speed = { classes: ['wind_speed'], units: WeatherCardEditor._SPEED_UNITS };
    const rules: Record<string, PickerRule> = {
      entity_temperature: { ...temperature, weather: 'temperature' },
      entity_apparent_temp: { ...temperature, weather: 'apparent_temperature' },
      entity_dew_point: { ...temperature, weather: 'dew_point' },
      entity_forecast_max: { ...temperature, weather: 'temperature' },
      entity_forecast_min: { ...temperature, weather: 'temperature' },
      entity_forecast_max_1: { ...temperature, weather: 'temperature' },
      entity_forecast_min_1: { ...temperature, weather: 'temperature' },
      entity_observed_max: { ...temperature },
      entity_observed_min: { ...temperature },
      entity_temp_next: { ...temperature },
      entity_temp_following: { ...temperature },
      entity_humidity: { classes: ['humidity'], units: ['%'], name: WeatherCardEditor._HUMIDITY_NAME, weather: 'humidity' },
      entity_pressure: { classes: ['pressure', 'atmospheric_pressure'], units: WeatherCardEditor._PRESSURE_UNITS, weather: 'pressure' },
      entity_wind_speed: { ...speed, weather: 'wind_speed' },
      entity_wind_speed_kt: { ...speed, weather: 'wind_speed' },
      entity_wind_gust: { ...speed, weather: 'wind_gust_speed' },
      entity_wind_gust_kt: { ...speed },
      entity_wind_bearing: { classes: ['wind_direction'], units: ['\u00b0'], weather: 'wind_bearing' },
      entity_wind_bearing_6h: { classes: ['wind_direction'], units: ['\u00b0'] },
      // the second batch
      entity_update_time: { classes: ['timestamp'] },
      entity_solar_radiation: { classes: ['irradiance'], units: ['W/m\u00b2', 'W/m2'] },
      entity_rain_rate: { classes: ['precipitation_intensity'], units: ['mm/h', 'in/h', 'mm/d', 'mm/min'] },
      entity_rainfall: { classes: ['precipitation'], units: ['mm', 'in'] },
      entity_pos: { classes: ['precipitation'], units: ['mm', 'in'] },
      entity_pos_1: { classes: ['precipitation'], units: ['mm', 'in'] },
      entity_possible_tomorrow: { classes: ['precipitation'], units: ['mm', 'in'] },
      entity_uv_index: { unitMatch: /uv/i, weather: 'uv_index' },
      entity_pm25: { classes: ['pm25'], units: ['\u03bcg/m\u00b3', '\u00b5g/m\u00b3', 'ug/m3'] },
      entity_pm10: { classes: ['pm10'], units: ['\u03bcg/m\u00b3', '\u00b5g/m\u00b3', 'ug/m3'] },
      entity_visibility: { classes: ['distance'], units: ['km', 'mi', 'm'], weather: 'visibility' },
      entity_moon: { options: 'full_moon', name: /moon|луна|lune|mond|luna|maan|księż|měsíc|måne|місяц/i },
      entity_lightning_distance: { classes: ['distance'], units: ['km', 'mi', 'm'], name: WeatherCardEditor._LIGHTNING_NAME, strictName: true },
      entity_lightning_azimuth: { units: ['\u00b0'], name: WeatherCardEditor._LIGHTNING_NAME, strictName: true },
      entity_hourly: { hourly: true },
    };
    return rules;
  })();
  private _pickerFilters: Record<string, (entity: { entity_id: string; attributes?: Record<string, unknown> }) => boolean> = {};
  private _houseMemo: Record<string, { states: unknown; any: boolean }> = {};

  // The filter of the picker of a setting, the same function each time (the picker draws its list again when it is given another); none for a setting that is not narrowed.
  private _filterFor(key: string) {
    if (!WeatherCardEditor._PICKER_RULES[key]) return undefined;
    return (this._pickerFilters[key] ??= (entity) => this._pickerOffers(key, entity));
  }

  private static _sensorFits(rule: PickerRule, entity: { entity_id: string; attributes?: Record<string, unknown> }): boolean {
    const attrs = entity.attributes ?? {};
    const text = `${entity.entity_id} ${String(attrs.friendly_name ?? '')}`.replace(/[._]/g, ' ');
    const nameOk = !rule.name || rule.name.test(text);
    if (rule.strictName && !nameOk) return false;
    if (rule.classes?.includes(String(attrs.device_class ?? ''))) return true;
    if (rule.options && Array.isArray(attrs.options) && attrs.options.includes(rule.options)) return true;
    const unit = String(attrs.unit_of_measurement ?? '');
    // a unit that says too little (per cent is a humidity, a battery, a load...) needs the name to say the rest
    if (rule.units?.includes(unit) || (rule.unitMatch && rule.unitMatch.test(unit))) return nameOk;
    // a rule that is only a name (a moon has no class and no unit)
    if (!rule.classes && !rule.units && !rule.unitMatch) return !!rule.name && nameOk;
    return false;
  }

  private static _weatherFits(rule: PickerRule, entity: { entity_id: string; attributes?: Record<string, unknown> }): boolean {
    if (rule.hourly) return (Number(entity.attributes?.supported_features ?? 0) & 2) === 2;   // WeatherEntityFeature.FORECAST_HOURLY
    if (!rule.weather) return true;
    const value = entity.attributes?.[rule.weather];
    return value !== undefined && value !== null && value !== '';
  }

  private _houseHas(key: string, domain: 'sensor' | 'weather'): boolean {
    const states = this.hass?.states as Record<string, { entity_id: string; attributes?: Record<string, unknown> }> | undefined;
    const id = `${key}:${domain}`;
    const memo = this._houseMemo[id];
    if (memo && memo.states === states) return memo.any;
    const rule = WeatherCardEditor._PICKER_RULES[key];
    const fits = domain === 'sensor' ? WeatherCardEditor._sensorFits : WeatherCardEditor._weatherFits;
    const any = !!states && Object.values(states).some((e) => e.entity_id.startsWith(`${domain}.`) && fits(rule, e));
    this._houseMemo[id] = { states, any };
    return any;
  }

  private _pickerOffers(key: string, entity: { entity_id: string; attributes?: Record<string, unknown> }): boolean {
    if (this._config?.option_editor_all_entities === true) return true;
    const rule = WeatherCardEditor._PICKER_RULES[key];
    if (!rule) return true;
    if (entity.entity_id.startsWith('weather.')) {
      // a house with no weather entity that gives an hourly forecast is offered every one, so that nothing is hidden from it
      return WeatherCardEditor._weatherFits(rule, entity) || (!!rule.hourly && !this._houseHas(key, 'weather'));
    }
    if (!entity.entity_id.startsWith('sensor.')) return true;
    return WeatherCardEditor._sensorFits(rule, entity) || !this._houseHas(key, 'sensor');
  }

  private _goBack(): void {
    this._subElementEditor = undefined;
  }

  get _show_section_overview(): boolean {
    return this._config?.show_section_overview !== false; //default on
  }

  get _show_section_extended(): boolean {
    return this._config?.show_section_extended !== false; //default on
  }

  get _show_section_slots(): boolean {
    return this._config?.show_section_slots !== false; //default on
  }

  get _show_section_daily_forecast(): boolean {
    return this._config?.show_section_daily_forecast !== false; //default on
  }

  get _show_section_charts(): boolean {
    return this._config?.show_section_charts !== false; //default on
  }

  // A section on the first screen: its switch, its place in the order, and one button for its page.
  private _sectionRow(block: string, showKey: string, on: boolean, icon: string, titleKey: string, edit: string, first: boolean, last: boolean, movable = true): TemplateResult {
    return html`
      <div class="section-flex section-row edit-${block.replace(/_/g, '-')}-section${on ? '' : ' off'}">
        <div class="section-label">
          <span class=${on ? "pwc-switch active" : "pwc-switch"} .value=${showKey} @click=${this._toggleVisibility}></span>
          <ha-icon class="section-icon" icon=${icon}></ha-icon>
          <div class="title-stack">
            <span class="section-title">${this._t(titleKey)}${this._newBadge(block)}</span>
            ${this._hint(block) ? html`<span class="row-summary">${this._hint(block)}</span>` : html``}
          </div>
        </div>
        <div>
          ${movable ? html`
          <ha-icon-button class="down-icon" .value=${block} .path=${mdiArrowDown} .disabled=${last} @click="${this._moveDown}">
          </ha-icon-button>
          <ha-icon-button class="up-icon" .value=${block} .path=${mdiArrowUp} .disabled=${first} @click="${this._moveUp}">
          </ha-icon-button>` : html`<div class="no-icon"></div><div class="no-icon"></div>`}
          <ha-icon-button class="edit-icon" .value=${edit} .path=${mdiPencil} @click="${this._editSubmenu}">
          </ha-icon-button>
        </div>
      </div>
    `;
  }

  private getConfigBlock(block: string, first: boolean, last: boolean): TemplateResult {
    switch (block) {
      case 'overview':
        return this._sectionRow(block, 'show_section_overview', this._show_section_overview !== false, 'mdi:eye-outline', 'overview_section', 'section_overview', first, last);
      case 'warnings':
        // the section shows the warnings; what it warns of is the topic Warnings
        return this._sectionRow(block, 'show_section_warnings', this._config?.show_section_warnings !== false, 'mdi:alert-outline', 'warnings_section', 'topic_warnings', first, last);
      case 'extended':
        return this._sectionRow(block, 'show_section_extended', this._show_section_extended !== false, 'mdi:text-box-outline', 'extended_section', 'section_extended', first, last);
      case 'slots':
        return this._sectionRow(block, 'show_section_slots', this._show_section_slots !== false, 'mdi:view-grid-outline', 'slots_section', 'section_slots', first, last);
      case 'daily_forecast':
        return this._sectionRow(block, 'show_section_daily_forecast', this._show_section_daily_forecast !== false, 'mdi:calendar-week', 'daily_forecast_section', 'section_daily_forecast', first, last);
      case 'charts':
        return this._sectionRow(block, 'show_section_charts', this._show_section_charts !== false, 'mdi:chart-line', 'charts_section', 'section_charts', first, last);
      case 'hourly_forecast':
        // A row of its own, but not a section: the hours are a view of the forecast, so there is nothing to reorder. Its switch, together with the daily
        // forecast's, decides which view shows.
        return this._sectionRow(block, 'show_section_hourly_forecast', this._config?.show_section_hourly_forecast === true, 'mdi:clock-outline', 'hourly_heading', 'section_hourly_forecast', first, last, false);
    }
    return html``;
  }

  // „Ново“ beside what 2.7 added, and on each row of the first screen how many new settings it holds. They stay through 2.7.x and go in 2.8.
  private static readonly _NEW_IN: Record<string, string[]> = {
    topic_appearance: ['icon_pack: photoreal', 'option_effects', 'option_effects_area'],
    topic_warnings: ['option_air_warning', 'option_warning_style'],
    topic_local_forecast: ['forecast_altitude from Home Assistant'],
    slots: ['pm25 and pm10'],
    charts: ['option_chart_height'],
  };
  private _new(n = 1): TemplateResult {
    return html`<span class="badge-new">${n === 1 ? this._t('badge_new') : this._t('badge_new_count').replace('{n}', String(n))}</span>`;
  }
  private _newBadge(id: string): TemplateResult | string {
    const n = WeatherCardEditor._NEW_IN[id]?.length ?? 0;
    return n ? this._new(n) : '';
  }

  // „Ново в 2.7“ is shown while this card lacks the photoreal icons or the weather effects, until „Не показвай повече“ in this browser.
  private static readonly _WHATS_NEW_KEY = `pwc-whats-new-${CARD_VERSION.split('.').slice(0, 2).join('.')}`;
  private static _whatsNewSeen(): boolean {
    try { return localStorage.getItem(WeatherCardEditor._WHATS_NEW_KEY) === '1'; } catch { return false; }
  }
  private _whatsNew(): TemplateResult {
    const tried = this._whatsNewBefore !== undefined;
    const has = this._config?.icon_pack === 'photoreal' && this._option_effects !== 'off';
    if (this._whatsNewHidden || (has && !tried)) return html``;
    return html`
      <section class="whats-new" aria-labelledby="pwc-whats-new-title">
        <div class="whats-new-head">
          <span class="topic-tile whats-new-tile"><ha-icon icon="mdi:creation-outline"></ha-icon></span>
          <h3 id="pwc-whats-new-title">${this._t('whats_new_title')}</h3>
        </div>
        <p>${this._t(tried ? 'whats_new_tried' : 'whats_new_body').replace('{save}', this._saveWord())}</p>
        <div class="whats-new-actions">
          <button class="whats-new-hide" @click=${this._whatsNewHide}>${this._t('whats_new_hide')}</button>
          <button class="whats-new-primary" style=${this._onPrimary()} @click=${tried ? this._whatsNewUndo : this._whatsNewTry}>${this._t(tried ? 'whats_new_undo' : 'whats_new_try')}</button>
        </div>
      </section>`;
  }
  // The word on Home Assistant's own Save button, so the note names the button the user sees; our translation only when it does not say.
  private _saveWord(): string {
    let word: unknown;
    try { word = (this.hass as unknown as { localize?: (key: string) => string })?.localize?.('ui.common.save'); } catch { word = undefined; }
    return typeof word === 'string' && word.trim() !== '' && word !== 'ui.common.save' ? word : this._t('whats_new_save');
  }
  // White or black on the theme's primary colour, whichever stands out more; the theme's own text colour when the colour cannot be read.
  private _onPrimary(): string {
    let primary = '';
    try { primary = getComputedStyle(this).getPropertyValue('--primary-color'); } catch { primary = ''; }
    const text = readableOn(primary);
    return text ? `color: ${text}` : '';
  }
  // Turns on what is missing, in the editor only: nothing is saved until Save, and Cancel drops it.
  private _whatsNewTry(): void {
    const cfg = { ...(this._config as Record<string, unknown>) };
    this._whatsNewBefore = { icon_pack: cfg.icon_pack, option_effects: cfg.option_effects };
    if (cfg.icon_pack !== 'photoreal') cfg.icon_pack = 'photoreal';
    if (this._option_effects === 'off') cfg.option_effects = 'subtle';
    this._whatsNewApply(cfg);
  }
  // Both options as they were before „Опитай“; one that was not set is not set again.
  private _whatsNewUndo(): void {
    const before = this._whatsNewBefore;
    if (!before) return;
    const cfg = { ...(this._config as Record<string, unknown>) };
    for (const key of ['icon_pack', 'option_effects'] as const) {
      if (before[key] === undefined) delete cfg[key]; else cfg[key] = before[key];
    }
    this._whatsNewBefore = undefined;
    this._whatsNewApply(cfg);
  }
  private _whatsNewHide(): void {
    try { localStorage.setItem(WeatherCardEditor._WHATS_NEW_KEY, '1'); } catch { /* without storage it shows again next time */ }
    this._whatsNewHidden = true;
  }
  private _whatsNewApply(cfg: Record<string, unknown>): void {
    this._config = cfg as WeatherCardConfig;
    fireEvent(this, 'config-changed', { config: this.sortObjectByKeys(this._config) });
  }

  private static readonly _TOPICS: [string, string][] = [
    ['topic_appearance', 'mdi:palette-outline'], ['topic_warnings', 'mdi:alert-outline'], ['topic_sky', 'mdi:weather-partly-cloudy'],
    ['topic_local_forecast', 'mdi:gauge'], ['topic_card', 'mdi:card-text-outline'],
  ];

  private _topicRows(): TemplateResult {
    return html`
      <div class="topics-heading">${this._t('topics_heading')}</div>
      <div class="settings-group">
      ${WeatherCardEditor._TOPICS.map(([id, icon]) => html`
        <button class="topic-row" .value=${id} data-topic=${id} @click=${this._editSubmenu}>
          <span class="topic-tile"><ha-icon icon=${icon}></ha-icon></span>
          <div class="title-stack topic-title">
            <span class="section-title">${this._t(id)}${this._newBadge(id)}</span>
            <span class="row-summary">${this._hint(id)}</span>
          </div>
          <ha-icon class="topic-chevron" icon="mdi:chevron-right"></ha-icon>
        </button>`)}
      </div>
    `;
  }

  // A hint under the title of each row of the first screen: what is in that section or topic, so that one knows which to open (2.7). It says
  // what is there rather than what it is set to, which the card beside the editor shows.
  private static readonly _HINTS: Record<string, string> = {
    warnings: 'hint_warnings', overview: 'hint_overview', extended: 'hint_extended', slots: 'hint_slots', daily_forecast: 'hint_daily_forecast',
    hourly_forecast: 'hint_hourly_forecast', charts: 'hint_charts', topic_appearance: 'hint_topic_appearance', topic_warnings: 'hint_topic_warnings',
    topic_sky: 'hint_topic_sky', topic_local_forecast: 'hint_topic_local_forecast', topic_card: 'hint_topic_card',
  };
  private _hint(id: string): string {
    const key = WeatherCardEditor._HINTS[id];
    return key ? this._t(key) : '';
  }

  protected render(): TemplateResult | void {
    if (!this.hass || !this._helpers) {
      return html``;
    }

    if (this._subElementEditor) return this._renderSubElementEditor();

    const htmlConfig: TemplateResult[] = [];
    const slots = this._section_order || [];

    htmlConfig.push(this._whatsNew());
    htmlConfig.push(html`<div class="topics-heading">${this._t('sections_heading')}</div>`);
    // the sections in one frame, as a list of the settings of Home Assistant is
    const sectionRows: TemplateResult[] = [];
    slots.forEach((slot, index) => {
      sectionRows.push(this.getConfigBlock(slot, index === 0, index + 1 === slots.length));
      // Directly beneath the forecast it belongs to, rather than at the end of the list where nobody would look for it.
      if (slot === 'daily_forecast') {
        sectionRows.push(this.getConfigBlock('hourly_forecast', false, false));
      }
    });
    htmlConfig.push(html`<div class="settings-group">${sectionRows}</div>`);
    htmlConfig.push(this._topicRows());
    // As in the cards of Home Assistant: what a tap does is not how the card looks, and comes last.
    htmlConfig.push(html`
      <ha-expansion-panel class="interactions" outlined .header=${this._t('interactions')}>
        ${this._interactions()}
      </ha-expansion-panel>
    `);

    return html`${htmlConfig}`;
  }


  private _t(key: string): string {
    return tEditor(this.hass?.language || 'en', key);
  }



  private _initialize(): void {
    if (this.hass === undefined) return;
    if (this._config === undefined) return;
    if (this._helpers === undefined) return;
    this._initialized = true;
  }

  private async loadCardHelpers(): Promise<void> {
    this._helpers = await (window as any).loadCardHelpers();
  }

  // Whether a change would leave the configuration as it is. It looks at the configuration itself, where an empty field and a missing key
  // are the same: comparing only with the field's getter let a cleared picker through as "no change" when the field had no getter (an
  // undefined value against the undefined of a missing getter), so clearing it saved nothing (#99). A field with a getter also skips the
  // value its getter shows for a missing key, as it always did, so a control that reports its shown default writes nothing.
  private _unchanged(key: string, value: unknown): boolean {
    if (((this._config as Record<string, unknown>)[key] ?? '') === (value ?? '')) return true;
    return `_${key}` in this && this[`_${key}`] === value;
  }

  private _valueChangedPicker(ev): void {
    if (!this._config || !this.hass) {
      return;
    }
    const target = ev.target;
    const value = ev.detail.value;
    if (this._unchanged(target.configValue, value)) {
      return;
    }
    if (target.configValue) {
      if (value) {
        this._config = {
          ...this._config,
          [target.configValue]: value,
        };
      } else {
        this._config = { ...this._config };
        delete this._config[target.configValue];
      }
    }
    fireEvent(this, 'config-changed', { config: this.sortObjectByKeys(this._config) });
  }

  private _valueChangedAction(configKey: string, ev): void {
    const value = ev.detail.value;
    if (value === undefined || value === null) return; // ignore init/reset fires
    this._config = { ...this._config, [configKey]: value } as WeatherCardConfig;
    fireEvent(this, 'config-changed', { config: this.sortObjectByKeys(this._config as Record<string, unknown>) });
  }

  private _editSubmenu(ev): void {
    if (ev.currentTarget) {
      const target = ev.currentTarget;
      this._subElementEditor = target.value;
    }
  }

  private _moveUp(ev): void {
    if (!this._config || !this.hass) {
      return;
    }
    if (ev.currentTarget) {
      const target = ev.currentTarget;
      if (this._config.section_order) {
        const slot = this._config.section_order.findIndex(t => t === target.value);
        // The arrows are disabled at the ends, but that is only the UI: a swap
        // past the start would write undefined into the list and the section
        // would vanish from the card.
        if (slot <= 0) return;
        const tmp_section_order = [...this._config.section_order];
        [tmp_section_order[slot], tmp_section_order[slot - 1]] = [this._config.section_order[slot - 1], this._config.section_order[slot]];
        this._config = {
          ...this._config,
          section_order: tmp_section_order,
        }
        //        [this._config.section_order[slot], this._config.section_order[slot - 1]] = [this._config.section_order[slot - 1], this._config.section_order[slot]];
      }
    }
    fireEvent(this, 'config-changed', { config: this.sortObjectByKeys(this._config) });
  }

  private _moveDown(ev): void {
    if (!this._config || !this.hass) {
      return;
    }
    if (ev.currentTarget) {
      const target = ev.currentTarget;
      if (this._config.section_order) {
        const slot = this._config.section_order.findIndex(t => t === target.value);
        if (slot === -1 || slot >= this._config.section_order.length - 1) return;
        const tmp_section_order = [...this._config.section_order];
        [tmp_section_order[slot], tmp_section_order[slot + 1]] = [this._config.section_order[slot + 1], this._config.section_order[slot]]
        this._config = {
          ...this._config,
          section_order: tmp_section_order,
        }
        //        [this._config.section_order[slot], this._config.section_order[slot + 1]] = [this._config.section_order[slot + 1], this._config.section_order[slot]];
      }
    }
    fireEvent(this, 'config-changed', { config: this.sortObjectByKeys(this._config) });
  }


  private _toggleVisibility(ev: Event): void {
    const btn = ev.currentTarget as any;
    const key = btn.value as string;
    const currentlyActive: boolean = btn.classList.contains('active');
    this._config = { ...this._config, [key]: !currentlyActive } as WeatherCardConfig;
    fireEvent(this, 'config-changed', { config: this.sortObjectByKeys(this._config as Record<string, unknown>) });
  }

  private _valueChanged(ev): void {
    if (!this._config || !this.hass) {
      return;
    }
    const target = ev.target;
    // ha-select fires value-changed with ev.detail.value; inputs use target.value
    const value = ev.detail?.value !== undefined ? ev.detail.value : (target.checked !== undefined ? target.checked : target.value);
    if (this._unchanged(target.configValue, value)) {
      return;
    }
    if (target.configValue) {
      if (value === '') {
        const tmpConfig = { ...this._config };
        delete tmpConfig[target.configValue];
        this._config = tmpConfig;
      } else {
        this._config = {
          ...this._config,
          [target.configValue]: value,
        };
      }
    }
    fireEvent(this, 'config-changed', { config: this.sortObjectByKeys(this._config) });
  }

  private _valueChangedNumber(ev): void {
    if (!this._config || !this.hass) {
      return;
    }
    const target = ev.target;
    if (this._unchanged(target.configValue, target.value)) {
      return;
    }
    if (target.configValue) {
      if (target.value === '' || target.value === null) {
        // a copy: the configuration may be the frozen one Home Assistant gave (#92)
        this._config = { ...this._config };
        delete this._config[target.configValue];
      } else {
        this._config = {
          ...this._config,
          [target.configValue]: Number(target.value),
        };
      }
    }
    fireEvent(this, 'config-changed', { config: this.sortObjectByKeys(this._config) });
  }

  static styles: CSSResultGroup = css`
    /* the first screen and the pages by topic (2.7) */
    .section-row {
      min-height: 48px;
    }
    .topics-heading, .group-heading {
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--secondary-text-color);
      margin: 18px 0 6px;
    }
    .topic-row {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      min-height: 48px;
      padding: 4px 0;
      border: 0;
      border-bottom: 1px solid var(--divider-color);
      background: none;
      color: var(--primary-text-color);
      font: inherit;
      text-align: left;
      cursor: pointer;
    }
    .topic-title {
      flex: 1;
    }
    /* A hint on two lines made a row as tall as its text, so its title met the hint of the row above. The air is around the text, not the
       row: a row of one line is as tall as its buttons and stays so; only a row whose text is taller grows by it. */
    .title-stack {
      display: flex;
      flex-direction: column;
      min-width: 0;
      padding: 4px 0;
    }
    /* a hint wraps to a second line rather than lose its end beside the arrows; a third is cut */
    .row-summary {
      font-size: 12px;
      line-height: 1.35;
      color: var(--secondary-text-color);
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .topic-chevron {
      color: var(--secondary-text-color);
    }
    /* each topic on a tile of its own colour (2.7): coral, amber, blue, teal and slate, light enough for a white icon on either theme */
    .whats-new {
      border: 1px solid var(--primary-color);
      border-radius: 12px;
      padding: 12px 16px;
      margin-bottom: 12px;
    }
    .whats-new-head { display: flex; align-items: center; gap: 12px; }
    .whats-new h3 { margin: 0; font-size: 1.05em; font-weight: 500; }
    .whats-new p { margin: 10px 0; line-height: 1.5; color: var(--secondary-text-color); }
    .whats-new .whats-new-tile { background: #3a7fd0; }
    .whats-new-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; }
    .whats-new-actions button {
      min-height: 40px;
      padding: 0 16px;
      border-radius: 8px;
      font: inherit;
      font-weight: 500;
      cursor: pointer;
    }
    .whats-new-hide { background: transparent; border: none; color: var(--secondary-text-color); }
    /* the text is set white or black from the primary colour (_onPrimary); this is for a colour that cannot be read */
    .whats-new-primary { background: var(--primary-color); border: none; color: var(--text-primary-color, #fff); }
    .badge-new {
      display: inline-block;
      margin-inline-start: 8px;
      padding: 1px 8px;
      border-radius: 999px;
      font-size: 0.75em;
      font-weight: 600;
      vertical-align: middle;
      color: var(--primary-color);
      background: color-mix(in srgb, var(--primary-color) 16%, transparent);
    }
    /* round, as the icons of the Settings of Home Assistant; 36 px, as 40 was heavy in a row of 56 */
    .topic-tile {
      flex: none;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      --mdc-icon-size: 20px;
      background: #67758a;
    }
    .topic-row[data-topic="topic_appearance"] .topic-tile { background: #d9694f; }
    .topic-row[data-topic="topic_warnings"] .topic-tile { background: #bd8110; }
    .topic-row[data-topic="topic_sky"] .topic-tile { background: #3a7fd0; }
    .topic-row[data-topic="topic_local_forecast"] .topic-tile { background: #1b8f84; }
    .topic-row[data-topic="topic_card"] .topic-tile { background: #67758a; }
    /* a section that is off: dimmed, its switch and its pencil as they are */
    .section-row.off .section-icon,
    .section-row.off .title-stack,
    .section-row.off .down-icon,
    .section-row.off .up-icon {
      opacity: 0.45;
    }
    /* choices made by pressing a picture */
    .picker {
      display: grid;
      gap: 10px;
      margin: 6px 0 14px;
    }
    .picker-packs { grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); }
    .picker-effects { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .picker-warnings { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .pick {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      min-height: 44px;
      padding: 9px 6px 8px;
      border: 1px solid var(--divider-color);
      border-radius: 12px;
      background: var(--secondary-background-color, transparent);
      color: var(--primary-text-color);
      font: 500 12.5px var(--paper-font-body1_-_font-family, inherit);
      cursor: pointer;
    }
    .pick.chosen {
      border: 2px solid var(--primary-color);
      padding: 8px 5px 7px;
    }
    .pick.chosen::after {
      content: '';
      position: absolute;
      top: 6px;
      right: 6px;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--primary-color);
    }
    .pick img { width: 54px; height: 54px; object-fit: contain; }
    .pick ha-icon { --mdc-icon-size: 34px; height: 54px; display: flex; align-items: center; color: var(--secondary-text-color); }
    .pick svg { width: 100%; height: auto; display: block; border-radius: 8px; }
    .pick > span:last-child { text-align: center; }
    .pick .ws { align-self: stretch; display: flex; align-items: center; gap: 6px; font-size: 11.5px; padding: 6px 8px; }
    .pick .ws svg { width: 14px; height: 14px; border-radius: 0; flex: none; }
    .pick .soft-bar { border-radius: 10px; background: rgba(255, 152, 0, 0.16); color: #ffb74d; }
    .pick .soft-pill { align-self: flex-start; border-radius: 999px; padding: 3px 9px; background: rgba(255, 193, 7, 0.14); color: #ffd54f; }
    .pick .classic-bar { border-left: 4px solid; color: var(--primary-text-color); }
    .pick .classic-bar.orange { border-color: #ff9800; background: rgba(255, 152, 0, 0.24); }
    .pick .classic-bar.yellow { border-color: #ffc107; background: rgba(255, 193, 7, 0.16); }
    .segmented {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      margin: 6px 0 10px;
      border: 1px solid var(--divider-color);
      border-radius: 10px;
      overflow: hidden;
    }
    .seg {
      min-height: 44px;
      border: 0;
      background: none;
      color: var(--primary-text-color);
      font: 500 14px var(--paper-font-body1_-_font-family, inherit);
      cursor: pointer;
    }
    .seg + .seg { border-left: 1px solid var(--divider-color); }
    /* a value offered to be taken with one press: the height of Home Assistant beside an empty station altitude */
    .offer {
      margin-top: 6px;
      min-height: 36px;
      padding: 6px 14px;
      border: 1px solid var(--primary-color);
      border-radius: 18px;
      background: none;
      color: var(--primary-color);
      font: 500 13px var(--paper-font-body1_-_font-family, inherit);
      cursor: pointer;
    }
    .seg.chosen { background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.22); color: var(--primary-color); }
    .page-title {
      font-size: 18px;
      font-weight: 500;
      margin-left: 4px;
    }
    /* under the two frames of the first screen: the same room above it and the same corners */
    .interactions {
      display: block;
      margin-top: 24px;
      border-radius: var(--ha-card-border-radius, 12px);
    }
    .toggle-row.disabled {
      opacity: 0.55;
      cursor: default;
    }

    ha-input,
    ha-entity-picker,
    ha-icon-picker,
    ha-selector {
      display: block;
      width: 100%;
      box-sizing: border-box;
    }
    .help-text {
      font-size: 12px;
      overflow-wrap: anywhere;
      line-height: 1.3;
      color: var(--secondary-text-color);
      margin: 2px 0 6px;
    }
    :host {
      display: block;
    }
    .ha-select-compat {
      display: block;
      width: 100%;
      max-width: 100%;
      box-sizing: border-box;
      padding: 8px;
      font-size: 13px;
      font-family: inherit;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 4px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      cursor: pointer;
      box-sizing: border-box;
    }
    .ha-select-compat:focus {
      outline: none;
      border-color: var(--primary-color, #03a9f4);
    }
    label.mdc-label {
      display: block;
      font-size: 12px;
      color: var(--secondary-text-color, #727272);
      margin-top: 8px;
      margin-bottom: 2px;
    }
    ha-input {
      display: block;
    }
    /* Three 48px buttons plus a spacer is 192px, which leaves nothing for a
       translated section name on a phone. */
    .section-flex .edit-icon,
    .section-flex .up-icon,
    .section-flex .down-icon,
    .section-flex .option-icon,
    .option-icon {
      --mdc-icon-button-size: 36px;
      --mdc-icon-size: 20px;
      flex: 0 0 auto;
    }
    .no-icon {
      display: inline-flex;
      width: 36px;
      flex: 0 0 auto;
    }
    /* .option {
      cursor: pointer;
    } */
    /* .row {
      display: flex;
      margin-bottom: -14px;
      pointer-events: none;
    } */
    /* .title {
      padding-left: 16px;
      margin-top: -6px;
      pointer-events: none;
    } */
    /* .secondary {
      padding-left: 40px;
      color: var(--secondary-text-color);
      pointer-events: none;
    } */
    /* .values {
      padding-left: 16px;
      background: var(--secondary-background-color);
    } */
    /* Each row also carries an .edit-<name>-section class with no rule of its
       own: intentional, as a stable hook for anyone styling the editor. */
    .section-flex {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    /* The buttons are fixed furniture; only the label may give way. Without this
       a long translated name pushes the submenu button onto its own line. */
    .section-flex > div:last-child {
      display: flex;
      align-items: center;
      flex: 0 0 auto;
      white-space: nowrap;
    }
    .section-label {
      display: flex;
      align-items: center;
      gap: 6px;
      flex: 1 1 auto;
      min-width: 0;
    }
    .visibility-spacer {
      width: 32px;
      flex-shrink: 0;
    }
    .section-title {
      font-size: 14px;
      font-weight: 500;
      color: var(--primary-text-color);
      margin-left: 2px;
      /* The label is the only part of the row allowed to give way; without this
         a two-word name wraps and pushes the buttons out of alignment with
         every other row. */
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    /* Global Options is not a section row but sits in the same list, so it must
       match: same icon size, same button size, same right-hand alignment. */
    /* The sub-editor's back button: styled here for the first time — it had a
       class but no rule, so it sat flush against the fields below. */
    .header {
      display: flex;
      align-items: center;
      margin-bottom: 4px;
    }
    .back-title {
      display: flex;
      align-items: center;
      font-size: 18px;
    }
    /* The arrow looks as it did (22 px, at the left edge, the title beside it) while the button keeps a 36 px target: the extra size is
       taken back with negative margins. Both the Material variables and Home Assistant's own, since its button reads the latter now. */
    .back-title .back-button {
      --ha-icon-button-size: 36px;
      --mdc-icon-button-size: 36px;
      --mdc-icon-size: 22px;
      --ha-icon-size: 22px;
      margin: -7px;
    }
    .global-options-flex {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 4px;
    }
    .global-options-flex .settings-icon {
      --mdc-icon-size: 20px;
    }
    .section-icon {
      /* ha-icon reads --mdc-icon-size today; keep the Material token until
         Home Assistant settles on a replacement in its Web Awesome migration */
      --mdc-icon-size: 20px;
      color: var(--secondary-text-color);
      opacity: 0.9;
      flex-shrink: 0;
      margin-right: 2px;
    }
    .toggle-row {
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 28px;
    }
    .pwc-switch {
      position: relative;
      display: inline-block;
      width: 30px;
      height: 16px;
      border-radius: 8px;
      background: var(--disabled-color, #9e9e9e);
      cursor: pointer;
      transition: background 0.2s ease;
      flex-shrink: 0;
    }
    .pwc-switch::after {
      content: '';
      position: absolute;
      top: 2px;
      left: 2px;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: #fff;
      transition: transform 0.2s ease;
      box-shadow: 0 1px 2px rgba(0,0,0,0.3);
    }
    .pwc-switch.active {
      background: var(--success-color, #4caf50);
    }
    .pwc-switch.active::after {
      transform: translateX(14px);
    }
    .toggle-label {
      font-size: 13px;
      color: var(--primary-text-color);
    }
    /* A real two-column grid rather than a bare flex row: equal halves that
       cannot overflow, and rows whose height is set by the taller column, so a
       field with a hint underneath no longer drags its neighbour out of line. */
    /* Each row is its own grid, so a tall left-hand cell in one row does not
       push the next row's right-hand cell out of line — but the columns of
       adjacent rows must still agree, hence the shared fraction and gap. Rows
       are also given a consistent bottom margin so a control with a hint under
       it does not appear to belong to the row below. */
    .side-by-side {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4px 8px;
      align-items: start;
      margin-bottom: 8px;
    }
    .side-by-side:last-child {
      margin-bottom: 0;
    }
    /* The hint belongs to the control above it, not to whatever follows */
    .side-by-side > div > .help-text {
      margin-bottom: 0;
    }
    .side-by-side > * {
      min-width: 0;
    }
    /* Anything the editor puts in a full-width row of its own */
    .side-by-side > .full-width {
      grid-column: 1 / -1;
    }
    .icon-side-by-side {
      display: flex;
    }
    .icon-condition {
      flex-grow: 1;
    }
    .no-switch {
      padding-left: 48px;
    }
    .condition_icon {
      position: relative;
    }
    .condition_icon .condition_icon_big {
      visibility: hidden;
      width: 96px;
      background-color: var(--card-background-color);
      border-radius: 6px;
      border-style: solid;
      border-width: 2px;
      /* Position the tooltip */
      position: absolute;
      z-index: 1;
      bottom: -50%;
      left: 60%;
      -webkit-transform: translateX(0%); /* Safari iOS */
      transform: translateX(-40%);
    }
    .condition_icon .condition_icon_big:after {
        content: "";
        position: absolute;
        top: 100%;
        left: 50%;
      }
    .condition_icon:hover .condition_icon_big {
      visibility: visible
    }
    /* The first screen as the Settings of Home Assistant draw a list (2.7): each group in one frame like a card, a thin line between its
       rows, a round icon in colour. The type keeps the sizes of beta.16 (a title of 14 px over a hint of 12 px), with a little more air
       around it than the 48 px of then, for the frame and the lines. Our own rules with the theme's variables, no element of HA's. */
    .topics-heading {
      font-size: 14px;
      font-weight: 500;
      letter-spacing: normal;
      text-transform: none;
      margin: 24px 0 8px;
      /* level with the start of the rows in the frame under it */
      padding-inline-start: 16px;
    }
    .settings-group {
      background: var(--ha-card-background, var(--card-background-color, #fff));
      border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
      border-radius: var(--ha-card-border-radius, 12px);
      overflow: hidden;
    }
    .settings-group > .section-row,
    .settings-group > .topic-row {
      box-sizing: border-box;
      min-height: 56px;
      /* logical sides: in Hebrew the row starts on the right */
      padding-block: 4px;
      padding-inline: 16px 8px;
    }
    .settings-group > * + * {
      border-top: 1px solid var(--divider-color, #e0e0e0);
    }
    .settings-group .section-title {
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
      margin-inline-start: 0;
    }
    .settings-group .row-summary {
      font-size: 12px;
      line-height: 16px;
    }
    .settings-group > .topic-row {
      gap: 16px;
      border-bottom: 0;
    }
    .settings-group > .topic-row:hover {
      background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
    }
    .settings-group > .topic-row:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: -2px;
    }
  `;
}
