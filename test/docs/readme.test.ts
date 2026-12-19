// The README against the code (#130). Each check comes from a mistake found in the README review for 2.7.0 (#129): a <details> left
// open, rows that hung outside their table, a count in a summary that was not the number of rows, "2.7.0 is in beta" after the stable
// release, an editor field under a name the editor does not have.
import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync, readdirSync } from 'fs';
import { join } from 'path';
import { sectionNames } from '../../src/types';

const ROOT = join(__dirname, '..', '..');
const README = readFileSync(join(ROOT, 'README.md'), 'utf8');
const LINES = README.split('\n');

function srcFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? srcFiles(join(dir, e.name)) : e.name.endsWith('.ts') ? [join(dir, e.name)] : []);
}
const ALL_SRC = srcFiles(join(ROOT, 'src')).map((f) => readFileSync(f, 'utf8')).join('\n');
// what the card does with a key; the editor is left out, since it shows a value without being where the card reads it
const CARD_SRC = srcFiles(join(ROOT, 'src')).filter((f) => !f.endsWith('editor.ts') && !f.includes('translations'))
  .map((f) => readFileSync(f, 'utf8')).join('\n');

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const inSrc = (key: string, src = ALL_SRC) => new RegExp(`\\b${escape(key)}\\b`).test(src);

// The README without its fenced code blocks, for the checks of the prose and the tables.
const PROSE = README.replace(/```[\s\S]*?```/g, '');

describe('README: <details>', () => {
  it('every <details> is closed and none is inside another', () => {
    const problems: string[] = [];
    let depth = 0;
    LINES.forEach((line, i) => {
      for (const tag of line.match(/<\/?details>/g) ?? []) {
        depth += tag === '<details>' ? 1 : -1;
        if (depth > 1) problems.push(`line ${i + 1}: a <details> inside another`);
        if (depth < 0) problems.push(`line ${i + 1}: a </details> without its <details>`);
      }
    });
    if (depth > 0) problems.push(`${depth} <details> not closed`);
    expect((README.match(/<details>/g) ?? []).length).toBe((README.match(/<\/details>/g) ?? []).length);
    expect(problems).toEqual([]);
  });
});

describe('README: tables', () => {
  const isRow = (l: string) => l.startsWith('|');
  const isRule = (l: string) => /^\|[\s:|-]+\|\s*$/.test(l) && l.includes('-');

  it('the count in each summary is the number of rows of the table under it', () => {
    const wrong: string[] = [];
    LINES.forEach((line, i) => {
      const m = line.match(/<summary>(.*)\((\d+)\)<\/summary>/);
      if (!m) return;
      let rows = 0;
      for (let j = i + 1; j < LINES.length && !LINES[j].includes('</details>'); j++) {
        // a row of the table, not its header (the line before the rule) or the rule; `custom1`–`custom4` is one row
        if (isRow(LINES[j]) && !isRule(LINES[j]) && !(j + 1 < LINES.length && isRule(LINES[j + 1]))) rows++;
      }
      if (rows !== Number(m[2])) wrong.push(`line ${i + 1}, "${m[1].trim()}": the summary says ${m[2]}, the table has ${rows}`);
    });
    expect(wrong).toEqual([]);
  });

  it('no table row hangs outside a table', () => {
    const hanging: string[] = [];
    LINES.forEach((line, i) => {
      if (!isRow(line) || (i > 0 && isRow(LINES[i - 1]))) return;
      // the first line of a block of rows has to be a header, with the rule under it
      if (!(i + 1 < LINES.length && isRule(LINES[i + 1]))) hanging.push(`line ${i + 1}: ${line.slice(0, 60)}`);
    });
    expect(hanging).toEqual([]);
  });
});

describe('README: keys', () => {
  it('every key in backticks exists in src/', () => {
    const keys = new Set([...PROSE.matchAll(/`([a-z][a-z0-9]*(?:_[a-z0-9]+)+)`/g)].map((m) => m[1]));
    expect([...keys].filter((k) => !inSrc(k))).toEqual([]);
  });

  it('every key in the YAML examples exists in src/, apart from Home Assistant\'s own', () => {
    // keys of Home Assistant in the examples of helpers, actions and templates, which the card does not read
    const HA = new Set(['platform', 'unit_time', 'time_window', 'navigation_path', 'round', 'source', 'name', 'action', 'service',
      'target', 'entity_id', 'entity', 'type', 'sensor', 'state', 'unique_id', 'unit_of_measurement', 'device_class', 'template',
      'max_age', 'sampling_size', 'state_characteristic', 'precision', 'views', 'cards', 'title', 'path', 'icon', 'data']);
    const keys = new Set<string>();
    for (const [, block] of README.matchAll(/```ya?ml\n([\s\S]*?)```/g)) {
      for (const m of block.matchAll(/^\s*(?:-\s+)?([a-z_][a-z0-9_]*):/gm)) keys.add(m[1]);
    }
    expect([...keys].filter((k) => !HA.has(k) && !inSrc(k))).toEqual([]);
  });
});

describe('README: defaults in the YAML reference', () => {
  // the rows of the key tables: | `key` | Type | Default | Description |
  const rows = [...PROSE.matchAll(/^\| `([a-z0-9_]+)` \| (\w+) \| ([^|]*) \|/gm)].map((m) => ({ key: m[1], type: m[2], def: m[3].trim() }));

  it('reads the tables', () => {
    expect(rows.length).toBeGreaterThan(100);
  });

  // A switch is on by default when the card reads it as `!== false` or `=== false` (or `?? true`), and off when it reads it as
  // `=== true` or by its truth alone. The card does not read a switch both ways.
  function switchDefault(key: string): boolean | undefined {
    let on = 0, off = 0, plain = 0;
    for (const m of CARD_SRC.matchAll(new RegExp(`\\b${key}\\b(?:\\s*(===|!==|\\?\\?)\\s*(true|false))?`, 'g'))) {
      const [, op, val] = m;
      if ((op === '!==' || op === '===') && val === 'false') on++;
      else if (op === '??' && val === 'true') on++;
      else if ((op === '!==' || op === '===') && val === 'true') off++;
      else if (op === '??' && val === 'false') off++;
      else plain++;
    }
    if (on && off) return undefined;
    if (on) return true;
    if (off || plain) return false;
    return undefined;
  }

  it('the default of every switch is the one the card uses', () => {
    const wrong: string[] = [];
    for (const { key, type, def } of rows.filter((r) => r.type === 'Boolean')) {
      const readme = def.match(/`(true|false)`/)?.[1];
      const code = switchDefault(key);
      if (readme === undefined || code === undefined) { wrong.push(`${key} (${type}): README "${def}", code ${code}`); continue; }
      if (String(code) !== readme) wrong.push(`${key}: README ${readme}, code ${code}`);
    }
    expect(wrong).toEqual([]);
  });

  // A number or a word with a default in the code: `key || 5`, `key ?? 'default'`, or `const x = Number(...key...);` followed by a
  // statement that ends in `: 75;` (what is taken when the value is not usable).
  function codeDefaults(key: string): Set<string> {
    const found = new Set<string>();
    for (const m of CARD_SRC.matchAll(new RegExp(`\\b${key}\\b\\)?\\s*(?:\\|\\||\\?\\?)\\s*(['"]?[\\w.-]+['"]?)`, 'g'))) found.add(m[1].replace(/['"]/g, ''));
    for (const m of CARD_SRC.matchAll(new RegExp(`const \\w+\\s*=\\s*Number\\([^;]*\\b${key}\\b[^;]*;\\s*\\n[^;]*?\\?[^;]*:\\s*([\\d.]+)\\s*;`, 'g'))) found.add(m[1]);
    return found;
  }

  it('the default of every number and word that the code spells out is the one in the README', () => {
    const wrong: string[] = [];
    for (const { key, def } of rows.filter((r) => r.type === 'Number' || r.type === 'String')) {
      const readme = def.match(/^`([^`]+)`$/)?.[1];
      const code = [...codeDefaults(key)].filter((v) => /^[\d.]+$|^[a-z][a-z-]*$/.test(v) && !['this', 'sensor'].includes(v));
      if (readme === undefined || code.length !== 1) continue;
      if (code[0] !== readme) wrong.push(`${key}: README ${readme}, code ${code[0]}`);
    }
    expect(wrong).toEqual([]);
  });

  it('the keys that must be checked are checked', () => {
    // so that a change in how the code is written does not leave these unchecked without anyone noticing
    for (const key of ['daily_forecast_days', 'hourly_forecast_hours', 'option_chart_height', 'daily_extended_forecast_days']) {
      expect(codeDefaults(key).size, key).toBe(1);
      expect(rows.find((r) => r.key === key)?.def, key).toBe('`' + [...codeDefaults(key)][0] + '`');
    }
    // the step: anything that is not more than one takes every hour
    expect(CARD_SRC).toMatch(/if \(!isFinite\(step\) \|\| step <= 1\) return window;/);
    expect(rows.find((r) => r.key === 'hourly_forecast_step')?.def).toBe('`1`');
  });

  it('section_order without a value is the order of the code', () => {
    const def = rows.find((r) => r.key === 'section_order')?.def;
    expect(def?.split(',').map((s) => s.trim())).toEqual(sectionNames);
  });
});

describe('README: the version', () => {
  const version: string = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).version;
  const stable = !version.includes('-beta');
  const minor = version.replace(/-.*$/, '').split('.').slice(0, 2).join('.');

  it.runIf(stable)('a stable version is not called a beta', () => {
    // the sentence itself in the message, not the whole README
    const sentence = (re: RegExp) => LINES.find((l) => re.test(l)) ?? null;
    expect(sentence(new RegExp(`${escape(minor)}(\\.\\d+)? is in beta`))).toBeNull();
    expect(sentence(/\bis in beta\b/)).toBeNull();
  });

  it('What\'s new is about the version in package.json', () => {
    // a patch release keeps the What's new of its minor version: 2.7.1 fixes what 2.7.0 brought
    const heading = README.match(/^## What's new in (\d+\.\d+)(\.\d+)?/m);
    expect(heading?.[1]).toBe(minor);
  });
});

describe('README: names from the editor', () => {
  // the texts of the English editor; a name in the README may leave out what follows a comma or a bracket:
  // "Min sun elevation" stands for "Min sun elevation, morning" and "…, evening", "PM2.5 sensor" for "PM2.5 sensor (µg/m³)"
  const en = readFileSync(join(ROOT, 'src', 'translations', 'en.ts'), 'utf8');
  const texts = [...en.matchAll(/:\s*(["'`])((?:\\.|(?!\1).)*)\1/g)].map((m) => m[2].trim().toLowerCase());
  const known = (name: string) => {
    const n = name.toLowerCase();
    return texts.some((t) => t === n || t.replace(/\s*\(.*\)$/, '') === n || t.startsWith(n + ',') || t.startsWith(n + ' ('));
  };
  // A bold name is one from the editor when the words around it say so: under **X**, on the page **X**, point **X** at, switch on
  // **X**, **X** page, **X** toggle and the like. Bold that ends in a full stop or a colon starts a paragraph and is not a name.
  const before = /(under|on the|in the|point|switch on|turn on|enable|choose|pick|set|with|toggle|the page|editor's)\s*$/i;
  const after = /^\s*(page|field|switch|option|toggle|dropdown|is set|on\b|enabled|row|at\b|→)/i;
  // names of Home Assistant and of the Marketplace, not of the card's editor
  const OTHERS = new Set(['redownload', 'interactions']);

  it('every name of a page or a field quoted in bold exists in the English editor', () => {
    const missing: string[] = [];
    for (const m of PROSE.matchAll(/\*\*([^*\n]+?)\*\*/g)) {
      const name = m[1].trim();
      if (/[.:,]$/.test(name) || name.startsWith('[')) continue;
      const b = PROSE.slice(Math.max(0, m.index! - 25), m.index);
      const a = PROSE.slice(m.index! + m[0].length, m.index! + m[0].length + 20);
      if (!before.test(b) && !after.test(a)) continue;
      for (const part of name.split('→').map((p) => p.trim())) {
        if (!OTHERS.has(part.toLowerCase()) && !known(part)) missing.push(part);
      }
    }
    expect(missing).toEqual([]);
  });
});

describe('README: pictures and links', () => {
  it('every images/… and icons/… path exists', () => {
    const paths = new Set([...README.matchAll(/(?:^|[/"'(\s`])((?:images|icons)\/[\w./-]+\.\w+)/gm)].map((m) => m[1]));
    expect(paths.size).toBeGreaterThan(10);
    expect([...paths].filter((p) => !existsSync(join(ROOT, p)))).toEqual([]);
  });

  it('every #anchor points to a heading or an id', () => {
    // GitHub's anchors: the heading in lower case, without punctuation, spaces as hyphens
    const slug = (h: string) => h.trim().toLowerCase().replace(/<[^>]+>/g, '').replace(/[^\w\- ]/g, '').replace(/ /g, '-');
    const targets = new Set(LINES.filter((l) => /^#{1,6} /.test(l)).map((l) => slug(l.replace(/^#+/, ''))));
    for (const m of README.matchAll(/\b(?:id|name)="([^"]+)"/g)) targets.add(m[1]);
    const anchors = new Set([...README.matchAll(/\]\(#([^)\s]+)\)|href="#([^"]+)"/g)].map((m) => m[1] ?? m[2]));
    expect(anchors.size).toBeGreaterThan(0);
    expect([...anchors].filter((a) => !targets.has(a))).toEqual([]);
  });
});
