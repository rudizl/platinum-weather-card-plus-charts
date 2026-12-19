import { describe, it, expect, afterEach, vi } from 'vitest';
import '../../src/platinum-weather-card';
import { forecastNumber } from '../../src/platinum-weather-card';
import { makeHass, baseConfig, renderCard, warnings } from '../helpers';

// #133: the DWD integration sends precipitation_probability: null for every day and every hour when it reads MOSMIX_S (its
// "hourly update" option), which has no chance of rain at all. The card turned null into the text "null" and that into NaN, and
// the strip said "NaN%" under every day. A value that is null, or text that is not a number, is a value the provider did not give.

const W = 'weather.dwd';
type Entry = Record<string, unknown>;
const NOW = '2026-12-19T09:30:00Z';

// Five days after today, at local midnight with a literal Z, as DWD writes them.
function days(pop: (i: number) => unknown, over: (i: number) => Entry = () => ({})): Entry[] {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(Date.UTC(2026, 11, 19 + i));
    const e: Entry = { datetime: d.toISOString().replace('.000', ''), condition: 'rainy', temperature: 4 + i, templow: i, precipitation: 0.5 * i, ...over(i) };
    const p = pop(i);
    if (p !== undefined) e.precipitation_probability = p;
    return e;
  });
}
const hours = (pop: (i: number) => unknown, over: (i: number) => Entry = () => ({})): Entry[] =>
  Array.from({ length: 6 }, (_, i) => {
    const e: Entry = { datetime: new Date(Date.UTC(2026, 11, 19, 10 + i)).toISOString(), condition: 'cloudy', temperature: 3, precipitation: 0.2, ...over(i) };
    const p = pop(i);
    if (p !== undefined) e.precipitation_probability = p;
    return e;
  });

afterEach(() => vi.useRealTimers());

async function mount(config: Record<string, unknown>, daily: Entry[], hourly: Entry[] = [], extraStates: Record<string, { state: string; attributes?: Record<string, unknown> }> = {}) {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(NOW));
  const hass = makeHass({
    [W]: { state: 'rainy', attributes: { temperature: 4, humidity: 90, precipitation_unit: 'mm', wind_speed_unit: 'km/h', supported_features: 3 } },
    'sun.sun': { state: 'above_horizon', attributes: { elevation: 10 } },
    ...extraStates,
  });
  hass.connection.subscribeMessage = (async (cb: (e: unknown) => void, msg: { type: string; forecast_type?: string }) => {
    if (msg.type === 'weather/subscribe_forecast') {
      const forecast = msg.forecast_type === 'hourly' ? hourly : daily;
      setTimeout(() => cb({ type: msg.forecast_type, forecast }), 0);
    }
    return () => undefined;
  }) as never;
  return (await renderCard(baseConfig({
    weather_entity: W, forecast_type: 'daily', show_section_daily_forecast: true, daily_forecast_days: 5,
    section_order: ['daily_forecast'], ...config,
  } as never), hass)) as HTMLElement;
}
const texts = (el: HTMLElement, sel: string) => [...(el.shadowRoot?.querySelectorAll(sel) ?? [])].map((e) => (e.textContent ?? '').trim());
const html = (el: HTMLElement) => el.shadowRoot?.innerHTML ?? '';
const across = (el: HTMLElement) => texts(el, '.daily-forecast-horiz-section .slot-text.pop');
const down = (el: HTMLElement) => texts(el, '.daily-forecast-vert-section .pop');

describe('forecastNumber', () => {
  it('reads numbers and numbers written as text', () => {
    expect(forecastNumber(57)).toBe(57);
    expect(forecastNumber(0)).toBe(0);
    expect(forecastNumber('57')).toBe(57);
    expect(forecastNumber(' 4.5 ')).toBe(4.5);
  });
  it('gives nothing for null, nothing, text and NaN', () => {
    for (const v of [null, undefined, '', '   ', '12 %', 'null', 'unknown', 'unavailable', NaN, Infinity, {}, true]) {
      expect(forecastNumber(v), String(v)).toBeUndefined();
    }
  });
});

describe('the chance of rain in the days across (#133)', () => {
  it('is the dashes for null, as DWD sends it, and never NaN', async () => {
    const el = await mount({}, days(() => null));
    expect(across(el)).toEqual(['---', '---', '---', '---', '---']);
    expect(html(el)).not.toContain('NaN');
  });
  it('is the dashes for text that is not a number', async () => {
    const el = await mount({}, days((i) => `${10 + i} %`));
    expect(across(el)).toEqual(['---', '---', '---', '---', '---']);
    expect(html(el)).not.toContain('NaN');
  });
  it('is read from a number written as text', async () => {
    expect(across(await mount({}, days((i) => String(10 + i))))).toEqual(['11', '12', '13', '14', '15']);
  });
  it('is the dashes where the key is missing, as it always was', async () => {
    expect(across(await mount({}, days(() => undefined)))).toEqual(['---', '---', '---', '---', '---']);
  });
  it('is a number where there is one, and the dashes only on the days without', async () => {
    expect(across(await mount({}, days((i) => (i % 2 ? null : 20 + i))))).toEqual(['---', '22', '---', '24', '---']);
  });
  it('keeps the temperatures and the rain of the same days', async () => {
    const el = await mount({}, days(() => null));
    expect(texts(el, '.daily-forecast-horiz-section .highTemp')).toEqual(['5', '6', '7', '8', '9']);
  });
});

describe('the chance of rain in the days down (#133)', () => {
  it('is the dashes for null and for text, and never NaN', async () => {
    const nul = await mount({ daily_forecast_layout: 'vertical' }, days(() => null));
    expect(down(nul)).toEqual(['---', '---', '---', '---', '---']);
    expect(html(nul)).not.toContain('NaN');
    const txt = await mount({ daily_forecast_layout: 'vertical' }, days(() => '40 %'));
    expect(down(txt)).toEqual(['---', '---', '---', '---', '---']);
    expect(html(txt)).not.toContain('NaN');
  });
  it('is read from a number written as text', async () => {
    expect(down(await mount({ daily_forecast_layout: 'vertical' }, days(() => '40')))).toEqual(['40', '40', '40', '40', '40']);
  });
});

describe('the other figures of a day, null or text', () => {
  it('a null high is the dashes, not 0 and not NaN', async () => {
    const el = await mount({}, days(() => 30, (i) => (i === 2 ? { temperature: null } : {})));
    expect(texts(el, '.daily-forecast-horiz-section .highTemp')[1]).toBe('---');
    expect(html(el)).not.toContain('NaN');
  });
  it('a null or text amount of rain is the dashes', async () => {
    const el = await mount({}, days(() => 30, (i) => (i === 1 ? { precipitation: null } : i === 2 ? { precipitation: '2 mm' } : {})));
    const pos = texts(el, '.daily-forecast-horiz-section .pos');
    expect(pos.slice(0, 2)).toEqual(['---', '---']);
    expect(html(el)).not.toContain('NaN');
  });
  it('the charts take no NaN from a null', async () => {
    const el = await mount({ section_order: ['daily_forecast', 'charts'], show_section_charts: true, option_show_temperature_chart: true, option_show_precipitation_chart: true },
      days(() => null, (i) => (i === 3 ? { precipitation: null, temperature: null } : {})));
    expect(html(el)).not.toContain('NaN');
  });
});

describe('the tooltip of a day', () => {
  it('leaves out a high and a wind that are null or text, rather than 0 or NaN', async () => {
    const el = await mount({ option_tooltips: true }, days(() => null, () => ({ temperature: null, templow: null, wind_speed: 'calm', precipitation: null })));
    const tips = texts(el, '.fcasttooltipblock');
    expect(tips.length).toBe(5);
    for (const t of tips) {
      expect(t).not.toContain('NaN');
      expect(t).not.toContain('↑ 0°');
      expect(t).not.toMatch(/km\/h|m\/s/);
    }
  });
});

describe('the chance of rain in the slots of today', () => {
  const slots = { section_order: ['slots'], slot_l1: 'popforecast', slot_l2: 'pop', slot_r1: 'remove', slot_l3: 'remove', slot_l4: 'remove', slot_l5: 'remove', slot_l6: 'remove', slot_r2: 'remove', slot_r3: 'remove', slot_r4: 'remove', slot_r5: 'remove', slot_r6: 'remove' };
  const slot = (el: HTMLElement, name: string) => (el.shadowRoot?.querySelector(`[data-slot="${name}"] .pop-text`)?.textContent ?? '').trim();
  const today = (pop: unknown) => days((i) => (i === 0 ? pop : 50));
  it('is the dashes for null, not 0', async () => {
    const el = await mount(slots, today(null));
    expect(slot(el, 'popforecast')).toBe('---');
    expect(html(el)).not.toContain('NaN');
  });
  it('is the dashes for text that is not a number', async () => {
    const el = await mount(slots, today('12 %'));
    expect(slot(el, 'popforecast')).toBe('---');
    expect(html(el)).not.toContain('NaN');
  });
  it('is the dashes for a sensor that says something other than a number', async () => {
    const el = await mount({ ...slots, entity_pop: 'sensor.chance' }, today(10), [], { 'sensor.chance': { state: 'n/a' } });
    expect(slot(el, 'popforecast')).toBe('---');
    expect(html(el)).not.toContain('NaN');
  });
  it('is the sensor\'s number where it has one', async () => {
    const el = await mount({ ...slots, entity_pop: 'sensor.chance' }, today(10), [], { 'sensor.chance': { state: '12' } });
    expect(slot(el, 'popforecast')).toBe('12');
  });
});

describe('the hours (#133)', () => {
  const hourly = { section_order: ['daily_forecast'], show_section_daily_forecast: false, show_section_hourly_forecast: true, entity_hourly: W, entity_sun: 'sun.sun', hourly_forecast_hours: 6, hourly_forecast_step: 1 };
  const pops = (el: HTMLElement) => texts(el, '.hourly-col .hourly-pop');
  it('take no NaN from a chance of rain that is null, and drop the row when every hour is', async () => {
    const el = await mount(hourly, days(() => null), hours(() => null));
    expect(texts(el, '.hourly-col').length).toBe(6);
    expect(el.shadowRoot?.querySelector('.hourly-pop')).toBeNull();
    expect(html(el)).not.toContain('NaN');
  });
  it('take no NaN from text, and show the hours that have a number', async () => {
    const el = await mount(hourly, days(() => null), hours((i) => (i === 1 ? 30 : i === 2 ? '40' : '50 %')));
    expect(pops(el)).toEqual(['', '30%', '40%', '', '', '']);
    expect(html(el)).not.toContain('NaN');
  });
  it('show the dashes for a null temperature, not 0°', async () => {
    const el = await mount(hourly, days(() => null), hours(() => 10, (i) => (i === 0 ? { temperature: null } : {})));
    expect(texts(el, '.hourly-col .hourly-temp')[0]).toBe('---');
  });
});

describe('a series of sensors for the chance of rain, and nothing else for the strip (#133)', () => {
  const series: Record<string, { state: string; attributes?: Record<string, unknown> }> = {};
  for (let i = 1; i <= 5; i++) series[`sensor.regenwahrscheinlichkeit_${i}`] = { state: String(10 * i), attributes: { unit_of_measurement: '%' } };
  it('draws the days, with the chance of rain from the sensors and the rest from the weather entity', async () => {
    const el = await mount({ entity_pop_1: 'sensor.regenwahrscheinlichkeit_1' }, days(() => null), [], series);
    expect(across(el)).toEqual(['10', '20', '30', '40', '50']);
    expect(texts(el, '.daily-forecast-horiz-section .highTemp')).toEqual(['5', '6', '7', '8', '9']);
  });
  it('the same in the days down', async () => {
    const el = await mount({ entity_pop_1: 'sensor.regenwahrscheinlichkeit_1', daily_forecast_layout: 'vertical' }, days(() => null), [], series);
    expect(down(el)).toEqual(['10', '20', '30', '40', '50']);
  });
  it('shows the dashes for a sensor of the series that is unknown, not NaN', async () => {
    const el = await mount({ entity_pop_1: 'sensor.regenwahrscheinlichkeit_1' }, days(() => null), [],
      { ...series, 'sensor.regenwahrscheinlichkeit_3': { state: 'unknown' } });
    expect(across(el)).toEqual(['10', '20', '---', '40', '50']);
    expect(html(el)).not.toContain('NaN');
  });
});

// The configuration check looks for the key, not for a number: a provider that has the chance of rain and none for tomorrow
// (DWD's null) is no fault of the configuration. A provider that has no such key still gets its warning, as before (#133).
describe('the warning for a key set to the weather entity by hand (#133)', () => {
  const popWarning = (el: HTMLElement) => warnings(el).filter((w) => w.includes('precipitation_probability'));
  it('is not given when every day says null, and the days show the dashes', async () => {
    const el = await mount({ entity_pop_1: W }, days(() => null));
    expect(popWarning(el)).toEqual([]);
    expect(across(el)).toEqual(['---', '---', '---', '---', '---']);
  });
  it('is not given either with all six keys set by hand', async () => {
    const six = { entity_forecast_icon_1: W, entity_summary_1: W, entity_forecast_min_1: W, entity_forecast_max_1: W, entity_pop_1: W, entity_pos_1: W };
    const el = await mount(six, days(() => null, () => ({ templow: null, precipitation: null })));
    expect(warnings(el)).toEqual([]);
  });
  it('is still given where the provider has no such key', async () => {
    const el = await mount({ entity_pop_1: W }, days(() => undefined));
    expect(popWarning(el).length).toBe(1);
    expect(popWarning(el)[0]).toContain('entity_pop_1 attribute forecast[1].precipitation_probability not found');
  });
});

// POB0815's own forecast from #133 (DWD, MOSMIX_S): every day null, rain on the 20th and 21st. The sensor series starts with
// tomorrow (_1 is tomorrow; today is sensor.regenwahrscheinlichkeit_heute), and so does the strip by default.
describe('the configuration and the data of #133', () => {
  const rows: Array<[number, string, number, number, number]> = [
    [19, 'cloudy', 3, 1, 0], [20, 'rainy', 6, 1, 0.8], [21, 'rainy', 4, 1, 3], [22, 'cloudy', 2, -1, 0],
    [23, 'cloudy', 4, -1, 0], [24, 'cloudy', 7, 1, 0], [25, 'cloudy', 7, 2, 0],
  ];
  const dwd = rows.map(([d, condition, temperature, templow, precipitation]) => ({
    datetime: `2026-12-${d}T00:00:00Z`, condition, precipitation_probability: null, temperature, templow, precipitation, uv_index: null,
  }));
  const series: Record<string, { state: string; attributes?: Record<string, unknown> }> = {
    'sensor.regenwahrscheinlichkeit_heute': { state: '12' },
  };
  [57, 69, 28, 33, 26].forEach((v, i) => { series[`sensor.regenwahrscheinlichkeit_${i + 1}`] = { state: String(v) }; });
  const user = {
    section_order: ['overview', 'slots', 'daily_forecast', 'charts', 'warnings', 'extended'], show_section_charts: true,
    option_show_precipitation_chart: true, option_show_temperature_chart: true, show_section_hourly_forecast: true,
    entity_pop: 'sensor.regenwahrscheinlichkeit_heute',
  };
  const icons = (el: HTMLElement) => [...(el.shadowRoot?.querySelectorAll('.day-horiz [data-icon]') ?? [])].map((e) => /rain/.test(e.getAttribute('data-icon') ?? '') ? 'rain' : 'cloud');
  it('shows the dashes and no warning, as posted', async () => {
    const el = await mount(user, dwd, [], series);
    expect(across(el)).toEqual(['---', '---', '---', '---', '---']);
    expect(warnings(el)).toEqual([]);
    expect(html(el)).not.toContain('NaN');
  });
  it('with entity_pop_1 the icon and the chance of rain of a column are the same day', async () => {
    const el = await mount({ ...user, entity_pop_1: 'sensor.regenwahrscheinlichkeit_1' }, dwd, [], series);
    expect(icons(el)).toEqual(['rain', 'rain', 'cloud', 'cloud', 'cloud']);
    expect(across(el)).toEqual(['57', '69', '28', '33', '26']);
    expect(warnings(el)).toEqual([]);
  });
  it('twice daily, with the series and no icon, draws the days from the day entries', async () => {
    const twice = rows.flatMap(([d, condition, temperature, templow]) => [
      { datetime: `2026-12-${d}T06:00:00Z`, is_daytime: true, condition, temperature, precipitation_probability: null },
      { datetime: `2026-12-${d}T18:00:00Z`, is_daytime: false, condition: 'cloudy', temperature: templow, precipitation_probability: null },
    ]);
    const el = await mount({ ...user, forecast_type: 'twice_daily', entity_pop_1: 'sensor.regenwahrscheinlichkeit_1', option_show_temperature_chart: false }, twice, [], series);
    expect(icons(el)).toEqual(['rain', 'rain', 'cloud', 'cloud', 'cloud']);
    expect(across(el)).toEqual(['57', '69', '28', '33', '26']);
    expect(texts(el, '.daily-forecast-horiz-section .highTemp')).toEqual(['6', '4', '2', '4', '7']);
  });
});
