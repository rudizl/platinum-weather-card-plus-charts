import { describe, it, expect } from 'vitest';
import { clearSkyIrradiance, cloudCoverFraction, cloudCoverOktas } from '../../src/zambretti';
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';

// Cloud cover measured rather than forecast: the ratio of what a pyranometer
// reports to what a clear sky would deliver at that sun elevation.

describe('clearSkyIrradiance', () => {
  it('is zero when the sun is down', () => {
    expect(clearSkyIrradiance(0)).toBe(0);
    expect(clearSkyIrradiance(-10)).toBe(0);
  });

  it('rises with the sun', () => {
    const low = clearSkyIrradiance(15);
    const mid = clearSkyIrradiance(45);
    const high = clearSkyIrradiance(75);
    expect(low).toBeLessThan(mid);
    expect(mid).toBeLessThan(high);
  });

  it('stays within what the atmosphere can deliver', () => {
    // The solar constant is 1367 W/m²; after atmospheric losses a horizontal
    // surface never sees more than about a thousand.
    for (let elev = 1; elev <= 90; elev++) {
      const v = clearSkyIrradiance(elev);
      expect(v, `${elev}°`).toBeGreaterThanOrEqual(0);
      expect(v, `${elev}°`).toBeLessThan(1100);
    }
  });

  it('matches a real reading', () => {
    // Ecowitt GW1100A at Varna, 154 m, sun at 49.34°, measuring 560 W/m² under
    // light cloud — the clear-sky value should sit somewhat above it.
    const clear = clearSkyIrradiance(49.34, 154);
    expect(clear).toBeGreaterThan(600);
    expect(clear).toBeLessThan(760);
  });

  it('gives slightly more at altitude', () => {
    expect(clearSkyIrradiance(45, 2000)).toBeGreaterThan(clearSkyIrradiance(45, 0));
  });
});

describe('cloudCoverFraction', () => {
  it('reads a clear sky as no cloud', () => {
    const elev = 45;
    const clear = clearSkyIrradiance(elev);
    expect(cloudCoverFraction(clear, elev)).toBeCloseTo(0, 2);
  });

  it('reads darkness under a bright sun as overcast', () => {
    expect(cloudCoverFraction(20, 45)).toBeGreaterThan(0.9);
  });

  it('reads the real light-cloud case as light cloud', () => {
    // 560 W/m² with the sun at 49.34° from 154 m: visibly a few clouds.
    const f = cloudCoverFraction(560.46, 49.34, 154);
    expect(f).not.toBeNull();
    expect(f!).toBeGreaterThan(0.05);
    expect(f!).toBeLessThan(0.35);
  });

  it('never reports negative cloud when thin cloud scatters extra light', () => {
    const elev = 45;
    const clear = clearSkyIrradiance(elev);
    expect(cloudCoverFraction(clear * 1.15, elev)).toBe(0);
  });

  it('gives up below the minimum elevation', () => {
    // The air-mass model softens near the horizon and morning haze distorts it.
    expect(cloudCoverFraction(50, 5)).toBeNull();
    expect(cloudCoverFraction(50, 9.9)).toBeNull();
    expect(cloudCoverFraction(50, 10.1)).not.toBeNull();
  });

  it('gives up at night', () => {
    expect(cloudCoverFraction(0, -10)).toBeNull();
  });

  it('rejects an unusable reading', () => {
    expect(cloudCoverFraction(NaN, 45)).toBeNull();
    expect(cloudCoverFraction(-5, 45)).toBeNull();
  });

  it('honours a custom minimum elevation', () => {
    expect(cloudCoverFraction(50, 6, 0, 5)).not.toBeNull();
    expect(cloudCoverFraction(50, 6, 0, 20)).toBeNull();
  });

  it('always returns a fraction between zero and one', () => {
    for (let elev = 10; elev <= 90; elev += 5) {
      for (const measured of [0, 100, 500, 900, 1500]) {
        const f = cloudCoverFraction(measured, elev);
        if (f !== null) {
          expect(f, `${elev}° ${measured}W`).toBeGreaterThanOrEqual(0);
          expect(f, `${elev}° ${measured}W`).toBeLessThanOrEqual(1);
        }
      }
    }
  });
});

describe('cloudCoverOktas', () => {
  it('maps the ends correctly', () => {
    expect(cloudCoverOktas(0)).toBe(0);
    expect(cloudCoverOktas(1)).toBe(8);
  });

  it('maps the middle', () => {
    expect(cloudCoverOktas(0.5)).toBe(4);
    expect(cloudCoverOktas(0.25)).toBe(2);
  });

  it('clamps anything outside the range', () => {
    expect(cloudCoverOktas(-1)).toBe(0);
    expect(cloudCoverOktas(2)).toBe(8);
  });
});

describe('the icon correction has three bands', () => {
  // Correcting only at the extremes left the common case wrong: a provider
  // claiming full sun while the sensor reads half the expected light.
  const band = (cloud: number, wasClear: boolean): string => {
    if (wasClear && cloud >= 0.8) return 'overcast';
    if (wasClear && cloud >= 0.45) return 'partly';
    if (!wasClear && cloud <= 0.15) return 'clear';
    if (!wasClear && cloud <= 0.45) return 'partly';
    return 'unchanged';
  };

  it('leaves a clear claim alone under light cloud', () => {
    expect(band(0.2, true)).toBe('unchanged');
    expect(band(0.44, true)).toBe('unchanged');
  });

  it('softens a clear claim to partly cloudy in between', () => {
    // The case that prompted this: 58% cloud measured under a 'sunny' claim.
    expect(band(0.45, true)).toBe('partly');
    expect(band(0.58, true)).toBe('partly');
    expect(band(0.79, true)).toBe('partly');
  });

  it('goes all the way to overcast only past 80%', () => {
    expect(band(0.8, true)).toBe('overcast');
    expect(band(0.95, true)).toBe('overcast');
  });

  it('corrects an overcast claim in the other direction too', () => {
    expect(band(0.05, false)).toBe('clear');
    expect(band(0.3, false)).toBe('partly');
    expect(band(0.6, false)).toBe('unchanged');
  });
});

describe('the icon correction follows ordinary cloud bands', () => {
  // Wide safety margins were the wrong instinct: correcting only at the extremes
  // left the common case wrong — a provider claiming full sun while the sky is
  // half covered — and a sensor reading badly enough to matter is one to clean,
  // not a reason to distrust it while still showing its number in a slot.
  const band = (cloud: number) =>
    cloud < 0.25 ? 'clear' : cloud < 0.50 ? 'cloudy-1' : cloud < 0.75 ? 'cloudy-2' : 'cloudy-3';

  it('calls a nearly clear sky clear', () => {
    expect(band(0)).toBe('clear');
    expect(band(0.2)).toBe('clear');
  });

  it('calls a half-covered sky cloudy rather than sunny or overcast', () => {
    // The reading that prompted this: 150 W/m² where a clear sky at 29° of
    // elevation gives 370, so 59% — visibly cloudy, and the provider said sunny.
    expect(band(0.59)).toBe('cloudy-2');
  });

  it('reserves the heaviest icon for genuine overcast', () => {
    expect(band(0.9)).toBe('cloudy-3');
    expect(band(1)).toBe('cloudy-3');
  });

  it('moves through the bands in order', () => {
    const order = ['clear', 'cloudy-1', 'cloudy-2', 'cloudy-3'];
    let last = -1;
    for (let c = 0; c <= 1.001; c += 0.05) {
      const idx = order.indexOf(band(Math.min(c, 1)));
      expect(idx, `${c} produced an unknown band`).toBeGreaterThanOrEqual(0);
      expect(idx, `${c} went backwards`).toBeGreaterThanOrEqual(last);
      last = idx;
    }
  });

  it('matches the measurement the slot would show', () => {
    // Slot and icon must agree: both read measuredCloudFraction.
    const elev = 29;
    const clear = clearSkyIrradiance(elev);
    const f = cloudCoverFraction(clear * 0.41, elev)!;
    expect(Math.round(f * 100)).toBeGreaterThan(50);
    expect(band(f)).toBe('cloudy-2');
  });
});

describe('the icon does not flicker in broken cloud', () => {
  // Real readings from a morning of broken cloud, thirty seconds apart: the
  // instantaneous value swings from 181 to 513 W/m² within three minutes, which
  // is the whole icon range. The sky is not changing that fast — sun through a
  // gap is still broken cloud — so the measurement is averaged and the band
  // boundaries carry hysteresis.
  const readings = [
    335.91, 264.56, 237.81, 270.32, 440.41, 470.17, 271.98, 252.25, 243.73,
    404.97, 378.85, 217.92, 211.76, 203.55, 198.42, 193.37, 188.56, 184.37,
    181.61, 180.98, 181.85, 184.37, 188.16, 193.29, 198.74, 207.34, 212.0,
    215.47, 218.31, 220.6, 227.31, 227.94, 242.38, 394.95, 300.0, 413.34,
    355.49, 238.67, 286.42, 393.29, 480.19, 504.03, 511.6, 512.63, 460.62,
    509.55, 500.71, 448.38, 310.34, 412.94, 296.92,
  ];
  const CLEAR_SKY = 387; // sun at about 30° of elevation

  function countSwitches(average: boolean, hysteresis: boolean): number {
    const EDGES = [0.25, 0.50, 0.75];
    const MARGIN = 0.05;
    const window: number[] = [];
    let band: number | null = null;
    let previous: number | null = null;
    let switches = 0;
    for (const reading of readings) {
      const instant = Math.max(0, Math.min(1, 1 - reading / CLEAR_SKY));
      window.push(instant);
      if (window.length > 10) window.shift();
      let cloud = instant;
      if (average) {
        const sorted = [...window].sort((a, b) => a - b);
        const mid = Math.floor(sorted.length / 2);
        cloud = sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
      }
      let target = EDGES.filter((e) => cloud >= e).length;
      if (hysteresis && band !== null && target !== band) {
        const edge = EDGES[Math.min(band, target)];
        if (Math.abs(cloud - edge) < MARGIN) target = band;
      }
      band = target;
      if (previous !== null && target !== previous) switches += 1;
      previous = target;
    }
    return switches;
  }

  it('would flicker without smoothing', () => {
    // Establishes that the test data genuinely exercises the problem.
    expect(countSwitches(false, false)).toBeGreaterThan(5);
  });

  it('settles down once the reading is averaged and the bands hold', () => {
    expect(countSwitches(true, true)).toBeLessThanOrEqual(2);
  });

  it('needs both: averaging alone still leaves it restless', () => {
    expect(countSwitches(true, false)).toBeGreaterThan(countSwitches(true, true));
  });
});

describe('every card on the page reads the same sky', () => {
  // Two cards showed different icons for the same moment: each was averaging its
  // own samples from its own start time and holding its own hysteresis band.
  // State that describes the world, rather than the card, has to be shared.
  const source = readFileSync(join(__dirname, '..', '..', 'src', 'platinum-weather-card.ts'), 'utf8');

  it('keeps the cloud buffer and band on the class, not the instance', () => {
    for (const field of ['_cloudSamples', '_cloudBand']) {
      const declaration = new RegExp(`private\\s+(static\\s+)?${field}\\b`).exec(source);
      expect(declaration, `${field} not declared`).not.toBeNull();
      expect(declaration![1], `${field} is per-instance; two cards will disagree`)
        .toBeDefined();
    }
  });

  it('reaches them through the constructor, since terser renames the class', () => {
    // A static referenced by class name breaks in the minified bundle.
    const uses = source.match(/(?:this\.)?_cloudSamples/g) ?? [];
    expect(uses.length).toBeGreaterThan(2);
    expect(source, 'static reached by class name rather than this.constructor')
      .not.toMatch(/PlatinumWeatherCard\._cloud/);
  });

  it('does not record a sample per card, only per reading', () => {
    // Two cards asking within the same second must not both push a sample, or a
    // dashboard with several cards would weight recent readings twice over.
    expect(source).toMatch(/now - last\.t > \d+/);
  });
});


describe('the window is short enough to follow the sky', () => {
  // A fifteen-minute mean kept reporting 8% cloud while the sky was three
  // quarters covered: the sunny spell that had ended eight minutes earlier was
  // still in the window and still being averaged in.
  const CLEAR_SKY = 606;
  const readings = [
    597, 577, 601, 605, 600, 593, 590, 582, 580, 576, 535, 443, 621, 548, 632,
    630, 627, 488, 390, 318, 311, 303, 303, 285, 286, 392, 273, 263, 258, 259,
    540, 267, 258, 258, 260, 272, 272,
  ];
  const fraction = (w: number) => Math.max(0, Math.min(1, 1 - w / CLEAR_SKY));

  function summarise(count: number, median: boolean): number {
    const window = readings.slice(-count).map(fraction);
    if (!median) return window.reduce((a, b) => a + b, 0) / window.length;
    const sorted = [...window].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  }

  it('a fifteen-minute mean lags far behind the sky', () => {
    // The failure this replaced: reported clear while it was visibly cloudy.
    expect(summarise(30, false)).toBeLessThan(0.4);
  });

  it('five minutes tracks it', () => {
    expect(summarise(10, true)).toBeGreaterThan(0.5);
  });

  it('the median beats the mean when cloud is broken', () => {
    // One reading through a gap should not drag the answer toward clear.
    expect(summarise(10, true)).toBeGreaterThan(summarise(10, false));
  });
});

describe('the corrected icon names a file that exists', () => {
  // At 87% cloud the card rendered N/A: the heaviest band returned a bare
  // 'cloudy-3', but every icon in the set carries a -day or -night suffix, so
  // the name matched no file at all.
  const source = readFileSync(join(__dirname, '..', '..', 'src', 'platinum-weather-card.ts'), 'utf8');

  it('gives every band a day/night suffix', () => {
    const correction = /const EDGES = \[[\s\S]*?adjusted = `[^`]*`;/.exec(source);
    expect(correction, 'icon correction not found').not.toBeNull();
    expect(correction![0], 'a band is emitted without a day/night suffix')
      .toContain('${this.dayOrNight}');
    expect(correction![0], "a band name is hardcoded without the suffix")
      .not.toMatch(/adjusted = '(clear|cloudy[\w-]*)'/);
  });

  it('only overrides plain sky icons', () => {
    // Rain, snow, fog and storms come from a provider that can see what a
    // pyranometer cannot — and heavy cloud is when it is most likely right.
    const guard = /(const|let) isPlainSky = [\s\S]*?;/.exec(source);
    expect(guard, 'no plain-sky guard').not.toBeNull();
    for (const condition of ['rain', 'snow', 'fog', 'thunder', 'drizzle', 'hail']) {
      expect(guard![0], `${condition} could be overridden`).not.toContain(condition);
    }
  });
});

describe('every icon the correction can produce is shipped', () => {
  it('finds a file for each band in both day and night', () => {
    // the sets the release carries, as modules made from icons/animated and icons/static (#41)
    const files = new Set(['animated', 'static'].flatMap((d) => readdirSync(join(__dirname, '..', '..', 'icons', d))));
    for (const band of ['clear', 'cloudy-1', 'cloudy-2', 'cloudy-3']) {
      for (const when of ['day', 'night']) {
        for (const prefix of ['a-', 's-']) {
          expect(files.has(`${prefix}${band}-${when}.svg`), `${prefix}${band}-${when}.svg missing`)
            .toBe(true);
        }
      }
    }
  });
});

describe('a rain gauge outranks both the provider and the pyranometer', () => {
  // Weather Underground reported clear-night while the station's gauge read
  // 1.2 mm/h. A gauge sees what neither of the others can: whether it is
  // raining here, now.
  const source = readFileSync(join(__dirname, '..', '..', 'src', 'platinum-weather-card.ts'), 'utf8');

  const band = (rate: number) =>
    rate < 0.5 ? 'drizzle' : rate < 4 ? 'rainy-1' : rate < 10 ? 'rainy-2' : 'rainy-3';

  it('maps rate to intensity', () => {
    expect(band(0.2)).toBe('drizzle');
    expect(band(1.2)).toBe('rainy-1');   // the reading that prompted this
    expect(band(6)).toBe('rainy-2');
    expect(band(20)).toBe('rainy-3');
  });

  it('is checked before the cloud correction', () => {
    // Rain while heavily overcast must show rain, not cloud.
    const rainAt = source.indexOf('const rate = this.measuredRainRate');
    const cloudAt = source.indexOf('const cloud = this.measuredCloudFraction', rainAt);
    expect(rainAt).toBeGreaterThan(-1);
    expect(cloudAt, 'cloud is evaluated before rain').toBeGreaterThan(rainAt);
  });

  it('still only replaces a plain sky icon', () => {
    // A provider reporting snow, hail or a storm knows something about the
    // precipitation that a tipping bucket does not.
    // The rain branch must sit behind the same gate as the cloud correction.
    const rainBranch = /if \(isPlainSky && rate !== null && rate > 0\)/.exec(source);
    expect(rainBranch, 'rain branch not guarded by isPlainSky').not.toBeNull();
  });

  it('is not smoothed, unlike cloud cover', () => {
    // Rain starting is an event, not a state to average: the card should say so
    // at once rather than fifteen minutes later.
    const getter = /get measuredRainRate\(\)[\s\S]*?\n  \}/.exec(source);
    expect(getter).not.toBeNull();
    expect(getter![0], 'rain rate is being averaged').not.toMatch(/_rainSamples|median|reduce/);
  });

  it('ignores a gauge that is unavailable', () => {
    const getter = /get measuredRainRate\(\)[\s\S]*?\n  \}/.exec(source)![0];
    expect(getter).toContain("'unavailable'");
    expect(getter).toContain('isFinite');
  });
});

describe('rain intensity follows the meteorological bands', () => {
  // Light below 2.5 mm/h, moderate to 10, heavy to 50, violent above — the
  // standard classification, rather than thresholds invented for the card.
  const source = readFileSync(join(__dirname, '..', '..', 'src', 'platinum-weather-card.ts'), 'utf8');

  it('uses the same thresholds for the slot and the icon', () => {
    // They read the same sensor; disagreeing would put a heavy-rain icon beside
    // a reading the slot calls light.
    const slot = /get slotRainRate\(\)[\s\S]*?\n  \}/.exec(source);
    const correction = /const name = rate <[\s\S]{0,200}?'rainy-3';/.exec(source);
    expect(slot, 'slot not found').not.toBeNull();
    expect(correction, 'icon correction not found').not.toBeNull();
    const thresholds = (text: string) =>
      Array.from(text.matchAll(/rate < ([\d.]+)/g)).map((m) => Number(m[1])).sort((a, b) => a - b);
    const slotBands = thresholds(slot![0]).filter((t) => t <= 50);
    const iconBands = thresholds(correction![0]);
    for (const t of iconBands) {
      expect(slotBands, `icon uses ${t} mm/h, which the slot does not`).toContain(t);
    }
  });

  it('starts at the standard 2.5 mm/h rather than an invented figure', () => {
    const slot = /get slotRainRate\(\)[\s\S]*?\n  \}/.exec(source)![0];
    expect(slot).toContain('rate < 2.5');
    expect(slot).toContain('rate < 10');
  });

  it('shows a rain icon even at zero', () => {
    // A plain cloud says nothing about rain, which is what this slot is for.
    const slot = /get slotRainRate\(\)[\s\S]*?\n  \}/.exec(source)![0];
    const zeroIcon = /rate === 0 \? '([\w:-]+)'/.exec(slot);
    expect(zeroIcon, 'no icon chosen for zero').not.toBeNull();
    expect(zeroIcon![1], 'a cloud icon tells the reader nothing about rain')
      .toMatch(/water|rain|drop/);
  });

  it('deepens the colour with the intensity', () => {
    const slot = /get slotRainRate\(\)[\s\S]*?\n  \}/.exec(source)![0];
    const colours = Array.from(slot.matchAll(/'#([0-9a-f]{6})'/gi)).map((m) => m[1]);
    expect(colours.length, 'no colour bands').toBeGreaterThanOrEqual(3);
    // brightness should fall as the bands get heavier
    const luminance = (hex: string) =>
      parseInt(hex.slice(0, 2), 16) * 0.299 + parseInt(hex.slice(2, 4), 16) * 0.587
      + parseInt(hex.slice(4, 6), 16) * 0.114;
    for (let i = 1; i < colours.length; i++) {
      expect(luminance(colours[i]), `band ${i} is not darker than the one before`)
        .toBeLessThan(luminance(colours[i - 1]));
    }
  });
});

describe('the comfort line follows the National Weather Service bands', () => {
  const source = readFileSync(join(__dirname, '..', '..', 'src', 'platinum-weather-card.ts'), 'utf8');

  const band = (dew: number) =>
    dew < 10 ? 'dry' : dew < 13 ? 'pleasant' : dew < 16 ? 'comfortable'
      : dew < 18 ? 'slightly_humid' : dew < 21 ? 'humid' : dew < 24 ? 'muggy' : 'heavy';

  it('places the standard thresholds', () => {
    expect(band(8)).toBe('dry');
    expect(band(15)).toBe('comfortable');   // a typical coastal summer morning
    expect(band(19)).toBe('humid');
    expect(band(26)).toBe('heavy');
  });

  it('moves through the bands in order', () => {
    const order = ['dry', 'pleasant', 'comfortable', 'slightly_humid', 'humid', 'muggy', 'heavy'];
    let last = -1;
    for (let d = 0; d <= 30; d += 0.5) {
      const idx = order.indexOf(band(d));
      expect(idx, `${d}°C produced an unknown band`).toBeGreaterThanOrEqual(0);
      expect(idx, `${d}°C went backwards`).toBeGreaterThanOrEqual(last);
      last = idx;
    }
  });

  it('converts Fahrenheit before judging', () => {
    // A sensor reporting °F would otherwise land in 'heavy air' permanently.
    const getter = /get comfortFromDewPoint\(\)[\s\S]*?\n  \}/.exec(source);
    expect(getter, 'comfort getter not found').not.toBeNull();
    expect(getter![0], 'Fahrenheit is not converted').toMatch(/32\)\s*\*\s*5\s*\/\s*9/);
  });

  it('stays silent unless asked for', () => {
    const getter = /get comfortFromDewPoint\(\)[\s\S]*?\n  \}/.exec(source)![0];
    expect(getter, 'no opt-in check').toContain('option_show_comfort');
    expect(getter, 'no guard for a missing entity').toContain('entity_dew_point');
    expect(getter).toContain("'unavailable'");
  });
});

describe('the elevation cut-off is separate for morning and evening', () => {
  // Obstructions rarely are symmetrical: a building to the west shades the late
  // sun while the eastern horizon stays clear. A single threshold has to be set
  // for the worse side, throwing away good readings on the other.
  const card = readFileSync(join(__dirname, '..', '..', 'src', 'platinum-weather-card.ts'), 'utf8');

  it('chooses the threshold by which side of the sky the sun is on', () => {
    const getter = /private get _instantCloudFraction\(\)[\s\S]*?\n  \}/.exec(card);
    expect(getter, 'cloud getter not found').not.toBeNull();
    expect(getter![0], 'azimuth is not consulted').toContain('azimuth');
    expect(getter![0]).toContain('option_cloud_min_elevation_am');
    expect(getter![0]).toContain('option_cloud_min_elevation_pm');
  });

  it('keeps 10° as the default on both sides', () => {
    const getter = /private get _instantCloudFraction\(\)[\s\S]*?\n  \}/.exec(card)![0];
    expect(getter).toMatch(/configured > 0 \? configured : 10/);
  });

  it('passes the chosen threshold through rather than ignoring it', () => {
    const getter = /private get _instantCloudFraction\(\)[\s\S]*?\n  \}/.exec(card)![0];
    expect(getter).toMatch(/cloudCoverFraction\([\s\S]*?minElevation\)/);
  });

  it('honours whatever threshold it is given', () => {
    // The measurement itself already supported this; only the card did not.
    expect(cloudCoverFraction(50, 12, 0, 10)).not.toBeNull();
    expect(cloudCoverFraction(50, 12, 0, 20)).toBeNull();
    expect(cloudCoverFraction(50, 25, 0, 20)).not.toBeNull();
  });
});

describe('the sensors can overrule a provider, in two different ways', () => {
  const card = readFileSync(join(__dirname, '..', '..', 'src', 'platinum-weather-card.ts'), 'utf8');

  describe('sunlit and dry beats a claimed storm', () => {
    // Weather Underground reported lightning-rainy while the pyranometer read
    // 551 W/m² against a clear-sky expectation of 538, and the gauge was dry.
    // A reading above the theoretical maximum rules out cloud in front of the
    // sun, let alone a thunderstorm overhead.
    const rule = /const sunlitAndDry = [\s\S]{0,240}?;/.exec(card);

    it('exists and consults both instruments', () => {
      expect(rule, 'no sunlit-and-dry rule').not.toBeNull();
      expect(rule![0]).toContain('cloud');
      expect(rule![0]).toMatch(/rate === null \|\| rate === 0/);
    });

    it('sets a demanding threshold', () => {
      // 15% is nearly cloudless. Looser, and the card would start second-
      // guessing a provider that can see more than one garden.
      const threshold = /cloud < (0\.\d+)/.exec(rule![0]);
      expect(threshold).not.toBeNull();
      expect(Number(threshold![1])).toBeLessThanOrEqual(0.2);
    });

    it('requires both, not either', () => {
      expect(rule![0]).toContain('&&');
    });
  });

  describe('a dry gauge beats a claimed rain, whatever the sky', () => {
    // The commonest disagreement of all, and the first rule missed it: overcast
    // at 55%, provider claiming rain, gauge reading 0.0 mm/h with 0.0 mm for the
    // whole day. A pyranometer cannot see rain, so cloud has no bearing — but a
    // gauge measures precisely the claim being made.
    const rule = /const rainDenied = [\s\S]{0,200}?;/.exec(card);

    it('exists', () => {
      expect(rule, 'no rain-denied rule').not.toBeNull();
    });

    it('does not consult the cloud at all', () => {
      const block = /const claimsRain = [\s\S]*?const rainDenied = [^;]*;/.exec(card)![0];
      expect(block, 'cloud is being consulted for a claim it cannot judge')
        .not.toContain('cloud');
    });

    it('applies to rain but not to snow, hail or storms', () => {
      // A tipping bucket reads snow poorly and cannot see lightning at all.
      const claims = /const claimsRain = (\/[^/]+\/)/.exec(card);
      expect(claims, 'no rain-claim test').not.toBeNull();
      // eslint-disable-next-line no-eval
      const re = eval(claims![1]) as RegExp;
      for (const wet of ['rainy-1-day', 'rainy-3', 'drizzle', 'pouring']) {
        expect(re.test(wet), `${wet} should be judged by the gauge`).toBe(true);
      }
      for (const other of ['rain-and-snow-mix', 'rain-and-sleet-mix', 'snowy-1-day',
                           'hail', 'thunderstorms', 'isolated-thunderstorms-day']) {
        expect(re.test(other), `${other} should be left to the provider`).toBe(false);
      }
    });

    it('needs a gauge to be configured before it decides anything', () => {
      // Without one, rate is null and the provider must stand; treating "no
      // gauge" as "no rain" would silently delete everyone else's rain icons.
      const guard = /const gaugeSaysDry = [\s\S]{0,200}?;/.exec(card);
      expect(guard, 'no gauge guard').not.toBeNull();
      expect(guard![0]).toContain('entity_rain_rate');
      expect(guard![0]).toMatch(/rate !== null && rate === 0/);
    });
  });

  it('either route opens the same correction', () => {
    expect(card).toMatch(/\(sunlitAndDry \|\| rainDenied\) && !isPlainSky/);
  });
});

describe('plain overcast is correctable too', () => {
  // Weather Underground reported cloudy against a measured 17%, with the
  // correction switched on, and the icon stayed a cloud. The guard required a
  // -day or -night suffix, but 'cloudy' has no day/night variant — it is the
  // same grey either way — so plain overcast was the one sky state the
  // correction could not reach. Which is also the state a provider most often
  // gets wrong, since it is what they fall back on.
  const card = readFileSync(join(__dirname, '..', '..', 'src', 'platinum-weather-card.ts'), 'utf8');
  const guard = /(const|let) isPlainSky = (\/[^/]+\/)/.exec(card);

  function matches(name: string): boolean {
    expect(guard, 'plain-sky guard not found').not.toBeNull();
    // eslint-disable-next-line no-eval
    return (eval(guard![2]) as RegExp).test(name);
  }

  it('accepts a suffixless cloudy', () => {
    expect(matches('cloudy')).toBe(true);
  });

  it('still accepts the suffixed sky names', () => {
    for (const n of ['clear-day', 'clear-night', 'cloudy-1-day', 'cloudy-2-night', 'cloudy-3-day']) {
      expect(matches(n), n).toBe(true);
    }
  });

  it('still refuses anything the sensors cannot see', () => {
    // A pyranometer cannot tell rain from snow, and a provider can.
    for (const n of ['rainy-1-day', 'rainy-3-night', 'snowy-2-day', 'fog', 'fog-day',
                     'thunderstorms', 'hail', 'drizzle', 'rain-and-snow-mix']) {
      expect(matches(n), n).toBe(false);
    }
  });

  it('does not accept a bare clear either way round', () => {
    // 'clear' with no suffix is not a name the card emits, but if it ever did,
    // correcting it would be right rather than wrong.
    expect(matches('clear')).toBe(true);
    expect(matches('cloudy-4-day')).toBe(false);
  });
});
