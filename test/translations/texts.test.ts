import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { join } from 'path';
import { TRANSLATIONS } from '../../src/translations';

// Small things found in the review of 9 November: the hint of a custom icon path was written in English in the editor while its translation
// sat unused in every language; two Bulgarian texts had a misspelt word and an English one. (The bands of the icon in the README are in
// test/icons/cloud-bands.test.ts.)

const read = (p: string) => readFileSync(join(__dirname, '..', '..', p), 'utf8');
const editorTexts = (lang: string) => (TRANSLATIONS as Record<string, { editor: Record<string, string> }>)[lang].editor;

describe('words (2.6.1)', () => {
  it('the hint of a custom icon path is the translation, not English for everyone', () => {
    expect(read('src/editor.ts')).not.toContain('Use {condition} as placeholder');
    expect(read('src/editor.ts')).toContain('this._t("icon_path_hint")');
    for (const lang of Object.keys(TRANSLATIONS)) expect(editorTexts(lang).icon_path_hint, lang).toContain('{condition}');
  });
  it('the Bulgarian texts say it in Bulgarian, and spell it right', () => {
    const bg = editorTexts('bg');
    expect(bg.icon_path_hint).not.toMatch(/плейсхол/);
    expect(bg.forecast_altitude_hint).not.toMatch(/sea-level/);
  });
});
