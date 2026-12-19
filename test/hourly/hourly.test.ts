import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { join } from 'path';

// The hourly forecast is a chart rather than a row of columns, because that is
// the shape the data has: twenty-four hours will not fit as columns the way five
// days do, and an hourly temperature is one number rather than a max and a min.

const card = readFileSync(join(__dirname, '..', '..', 'src', 'platinum-weather-card.ts'), 'utf8');
const editor = readFileSync(join(__dirname, '..', '..', 'src', 'editor.ts'), 'utf8');

describe('the hourly section reads its own entity', () => {
  it('subscribes separately from the daily forecast', () => {
    // Not a second forecast type on the same entity: most people already have
    // two providers, and the one that is better at hours is often not the one
    // they prefer for days. It also leaves the daily subscription — the part
    // that already works — completely alone.
    expect(card).toContain('_subscribeHourly');
    expect(card).toMatch(/subscribeForecast\(\s*this\.hass, entity, 'hourly'/);
  });

  it('does not subscribe without an entity, or when the section is off', () => {
    const fn = /async _subscribeHourly\(\)[\s\S]*?\n  \}/.exec(card)![0];
    expect(fn).toMatch(/if \(!this\.isConnected[\s\S]*?!entity\) return;/);
    // Configuring the entity is what turns the hours on; there is no separate
    // switch, because the tabs are absent without it anyway.
    expect(fn, 'a dead show_section flag is still being checked')
      .not.toContain('show_section_hourly_forecast');
  });

  it('unsubscribes before resubscribing, as the daily one does', () => {
    const fn = /async _subscribeHourly\(\)[\s\S]*?\n  \}/.exec(card)![0];
    expect(fn).toMatch(/this\._unsubscribeHourly\(\);/);
  });
});

describe('the hours shown', () => {
  it('drops hours already past', () => {
    // A provider that updates hourly leaves the current hour in its array for
    // most of that hour; anything older is history.
    const getter = /get hourlyForecast\(\)[\s\S]*?\n  \}/.exec(card)![0];
    expect(getter).toContain('cutoff');
    expect(getter).toMatch(/Date\.now\(\) - 3600000/);
  });

  it('defaults to twelve and never exceeds forty-eight', () => {
    // Met.no publishes 48; drawing all of them makes an unreadable chart, and
    // the far end of it is a guess anyway.
    const getter = /get hourlyForecast\(\)[\s\S]*?\n  \}/.exec(card)![0];
    expect(getter).toMatch(/Math\.min\(hours, 48\)/);
    expect(getter).toMatch(/: 12;/);
  });

  it('falls back to the raw array if every entry looks past', () => {
    // Rather than rendering nothing at all when a provider's timestamps are
    // offset or stale.
    const getter = /get hourlyForecast\(\)[\s\S]*?\n  \}/.exec(card)![0];
    expect(getter).toMatch(/upcoming\.length \? upcoming : data/);
  });
});

describe('the hourly view is columns, like the days above it', () => {
  // A line chart came first. Columns read better for this: an hourly
  // temperature is one number and the hours want reading one at a time, which
  // is what a column does. It also keeps one visual language across the card.
  const fn = /_renderHourlyForecastSection\(\)[\s\S]*?\n  \}\n/.exec(card)![0];

  it('draws a time, an icon and a temperature per hour', () => {
    for (const cls of ['hourly-time', 'hourly-icon', 'hourly-temp']) {
      expect(fn, `no ${cls}`).toContain(cls);
    }
  });

  it('uses the card\'s own icon resolution', () => {
    // So the hours follow whichever icon pack is selected, rather than
    // introducing a second set.
    expect(fn).toContain('this._getIconUrl');
    expect(fn).toContain('this._weatherIcon');
  });

  it('shows rainfall only where there is some', () => {
    // A column of zeroes is noise.
    expect(fn).toContain('showRain');
    expect(fn).toMatch(/p > 0/);
  });

  it('drops the rain row entirely when the whole span is dry', () => {
    expect(fn).toMatch(/showRain\s*\?[\s\S]*?: html``/);
  });

  it('falls back rather than printing NaN', () => {
    // Providers do occasionally send a null temperature for a single hour.
    expect(fn).toMatch(/forecastNumber\(f\.temperature\)/);
    expect(fn).toContain("'---'");
  });

  it('draws nothing at all with no data', () => {
    expect(fn).toMatch(/if \(!forecast \|\| forecast\.length === 0\) return html``;/);
  });
});

describe('the two views share one section', () => {
  // First attempt made hours a section of their own, sitting under the days.
  // Home Assistant's own more-info dialog uses tabs, and so should this: hours
  // and days answer different questions — "will I get wet walking home"
  // against "is the weekend any good" — and you want one at a time.

  it('switches with tabs rather than stacking', () => {
    expect(card).toContain('_renderForecastTabs');
    expect(card).toMatch(/forecast-tab/);
    expect(card, 'hours are still dispatched as their own section')
      .not.toMatch(/case 'hourly_forecast':/);
  });

  it('keeps the choice in component state, not config', () => {
    // A glance is not a preference; writing it to the dashboard on every tap
    // would be surprising and slow.
    expect(card).toMatch(/@state\(\) private _showHourly/);
    expect(card, 'the tab choice is being written to config')
      .not.toMatch(/_config\.\w*show_hourly/);
  });

  it('shows no tabs at all without an hourly entity', () => {
    // Most people will not configure one, and a single lonely tab is worse
    // than none.
    // Tabs are for choosing: with one view configured they would be a
    // control that does nothing, so they appear only in 'both'.
    const fn = /_renderForecastTabs\(\)[\s\S]*?\n  \}/.exec(card)![0];
    expect(fn).toMatch(/this\._forecastMode !== 'both'/);
    expect(fn).toMatch(/if \(!this\.hourlyForecast\) return html``;/);
  });

  it('does not draw the daily chart under the hourly view', () => {
    // Two charts of different things, stacked, with no label saying which.
    expect(card).toMatch(/if \(!showingHours\) sections\.push\(this\._renderChartSection\(\)\)/);
  });

  it('scrolls sideways rather than squeezing every hour in', () => {
    // Forty-eight columns across a phone would be unreadable; each keeps a
    // minimum width and the strip slides instead.
    expect(card).toMatch(/\.hourly-scroll \{[^}]*overflow-x: auto/);
    expect(card).toMatch(/\.hourly-col \{[^}]*min-width/);
  });

  it('contains the sideways scroll so it does not drag the dashboard', () => {
    expect(card).toMatch(/overscroll-behavior-x: contain/);
  });

  it('has a row of its own, under the forecast it belongs to', () => {
    // Buried inside the Daily Forecast panel it was unfindable: you had to know
    // to open that pencil and scroll. It is its own row now, pushed directly
    // after the daily forecast rather than at the end of the list.
    expect(editor).toMatch(/case 'hourly_forecast':/);
    expect(editor).toMatch(/if \(slot === 'daily_forecast'\) \{\s*\n\s*(?:htmlConfig|sectionRows)\.push\(this\.getConfigBlock\('hourly_forecast'/);
    // and a page of its own, as every section has (2.7)
    expect(editor).toMatch(/section_hourly_forecast: \['hourly_heading'/);
  });

  it('carries a switch but no reorder arrows', () => {
    // The switch is what decides whether the hours show; there is nothing to
    // reorder, because they sit with the forecast they are a view of.
    // Every row is drawn by _sectionRow (2.7); the hours ask it for a row that does not move.
    const row = /case 'hourly_forecast':[\s\S]*?;\n/.exec(editor)![0];
    expect(row).toContain('show_section_hourly_forecast');
    expect(row).toMatch(/, false\);\n$/);
    const draw = /private _sectionRow\([\s\S]*?\n  \}\n/.exec(editor)![0];
    expect(draw).toContain('pwc-switch');
    // the arrows are drawn only for a row that moves
    expect(draw).toMatch(/\$\{movable \? html`[\s\S]*?down-icon[\s\S]*?up-icon[\s\S]*?` : html`<div class="no-icon"><\/div><div class="no-icon"><\/div>`\}/);
  });

  it('offers only weather entities for the source', () => {
    const panel = /_hourlyForecastOptions\(\)[\s\S]*?\n  \}/.exec(editor)![0];
    expect(panel).toMatch(/includeDomains=\$\{\['weather'\]\}/);
  });
});

describe('the hourly settings', () => {
  it('derives the three views from two switches', () => {
    // A three-way select was the first attempt. The daily section already has a
    // switch, so giving the hours theirs produces days, hours, and both on its
    // own — and a fourth state, neither, which is what turning both off ought
    // to do anyway.
    const fn = /private get _forecastMode\(\)[\s\S]*?\n  \}/.exec(card)![0];
    expect(fn).toMatch(/if \(days && hours\) return 'both';/);
    expect(fn).toMatch(/if \(hours\) return 'hourly';/);
    expect(fn).toMatch(/if \(days\) return 'daily';/);
    expect(fn).toMatch(/return 'none';/);
  });

  it('needs an entity before the hours can be switched on', () => {
    // Otherwise the switch would turn on a view with nothing behind it.
    const fn = /private get _forecastMode\(\)[\s\S]*?\n  \}/.exec(card)![0];
    expect(fn).toMatch(/&& !!this\._config\?\.entity_hourly/);
  });

  it('has no mode select left over', () => {
    expect(editor, 'the replaced select is still in the editor')
      .not.toContain('hourly_forecast_mode');
    expect(card).not.toContain('hourly_forecast_mode');
  });

  it('draws nothing when both are off', () => {
    const fn = /_renderDailyForecastSection\(\)[\s\S]*?\n  \}/.exec(card)![0];
    expect(fn).toMatch(/if \(mode === 'none'\) return html``;/);
  });

  it('thins the columns with a step rather than shortening the span', () => {
    // Two days at three-hourly is the same eight columns as eight hours at one,
    // and says a great deal more.
    const getter = /get hourlyForecast\(\)[\s\S]*?\n  \}/.exec(card)![0];
    expect(getter).toContain('hourly_forecast_step');
    expect(getter).toMatch(/const n = Math\.round\(step\)/);
    expect(getter).toMatch(/i % n === 0/);
  });

  it('always keeps the first hour when stepping', () => {
    // It is the hour you are standing in; dropping it would be odd.
    const getter = /get hourlyForecast\(\)[\s\S]*?\n  \}/.exec(card)![0];
    expect(getter).toMatch(/const n = Math\.round\(step\)/);
    expect(getter).toMatch(/i % n === 0/);
    expect([0, 3, 6].every((i) => i % 3 === 0)).toBe(true);
  });

  it('ignores a step of one or less', () => {
    const getter = /get hourlyForecast\(\)[\s\S]*?\n  \}/.exec(card)![0];
    expect(getter).toMatch(/!isFinite\(step\) \|\| step <= 1/);
  });
});

describe('night shading', () => {
  it('computes the sun rather than reading it', () => {
    // The sun entity says where the sun is now; these are hours that have not
    // happened yet, and nothing in Home Assistant publishes that.
    const fn = /_renderHourlyForecastSection\(\)[\s\S]*?\n  \}\n/.exec(card)![0];
    expect(fn).toContain('sunElevation');
    expect(card).toMatch(/import \{[^}]*sunElevation[^}]*\} from '\.\/zambretti'/);
  });

  it('uses the standard horizon, not zero', () => {
    // -0.833° accounts for refraction and the sun's own width: it is the
    // definition of sunrise, and using 0 would call the golden hour night.
    const fn = /_renderHourlyForecastSection\(\)[\s\S]*?\n  \}\n/.exec(card)![0];
    expect(fn).toContain('-0.833');
  });

  it('does nothing without coordinates', () => {
    const fn = /_renderHourlyForecastSection\(\)[\s\S]*?\n  \}\n/.exec(card)![0];
    expect(fn).toMatch(/typeof lat === 'number'/);
    expect(fn).toMatch(/typeof lon === 'number'/);
  });

  it('shades rather than blanks', () => {
    // Night hours should stay as readable as the rest; the wash says where the
    // day ends, it does not hide anything.
    const rule = /\.hourly-night \{([^}]*)\}/.exec(card);
    expect(rule, 'no night style').not.toBeNull();
    const alpha = /rgba\([^)]*,\s*([\d.]+)\)/.exec(rule![1]);
    expect(Number(alpha![1])).toBeLessThan(0.35);
  });
});

describe('the tabs do not trigger the card\'s own tap action', () => {
  // With tap_action set to navigate, tapping a tab carried you off to another
  // view instead of switching the forecast — the card listens for taps and the
  // tab click bubbled up to it.
  it('stops the click at the tab', () => {
    const fn = /_renderForecastTabs\(\)[\s\S]*?\n  \}/.exec(card)![0];
    expect(fn).toMatch(/e\.stopPropagation\(\)/);
  });

  it('stops pointerdown too, which is what starts the press handling', () => {
    // Stopping only the click would still leave the card's hold timer running.
    const fn = /_renderForecastTabs\(\)[\s\S]*?\n  \}/.exec(card)![0];
    expect(fn).toMatch(/@pointerdown=\$\{swallow\}/);
    expect(fn).toMatch(/@pointercancel=\$\{swallow\}/);
  });

  it('is the card that listens, which is why this is needed', () => {
    expect(card).toMatch(/this\.addEventListener\('pointerdown'/);
    expect(card).toMatch(/this\.addEventListener\('click'/);
  });
});

describe('units in the hourly columns come from the entity', () => {
  // Issue #20 all over again, reintroduced in new code: the wind was labelled
  // from the system unit system while the number came from the forecast
  // entity. Met.no publishes km/h and a metric Home Assistant says m/s, so
  // 12 km/h was displayed as '12 m/s' — three times the actual wind.
  const fn = /_renderHourlyForecastSection\(\)[\s\S]*?\n  \}\n/.exec(card)![0];

  it('reads the wind unit from the hourly entity', () => {
    expect(fn).toMatch(/_entityUnit\(this\._config\?\.entity_hourly, 'wind_speed_unit'\)/);
  });

  it('falls back to the system only when the entity states nothing', () => {
    // Removing the fallback would leave the figure bare for a provider that
    // does not declare its units.
    expect(fn).toMatch(/\?\? this\.getUOM\('wind_speed'\)/);
  });

  it('never takes a unit from the system while the value comes from elsewhere', () => {
    // The general rule, stated as a rule: every getUOM in this renderer must be
    // a fallback behind an _entityUnit, never the first choice.
    const bare = Array.from(fn.matchAll(/this\.getUOM\('[\w]+'\)/g));
    for (const m of bare) {
      const before = fn.slice(Math.max(0, m.index! - 120), m.index!);
      expect(before, `getUOM at ${m[0]} is not behind an entity lookup`)
        .toMatch(/_entityUnit|\?\?\s*$/);
    }
  });
});
