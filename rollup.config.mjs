import typescript from '@rollup/plugin-typescript';
import keysModule from 'ts-transformer-keys/transformer.js';
import commonjs from '@rollup/plugin-commonjs';
import nodeResolve from '@rollup/plugin-node-resolve';
import terser from '@rollup/plugin-terser';
import json from '@rollup/plugin-json';

// ts-transformer-keys is CommonJS with exports.default, so from ESM the function is one level down
const keysTransformer = keysModule.default ?? keysModule;

// The TypeScript step of both builds: no type check here (npm run typecheck does that), and keys<T>() from ts-transformer-keys
// turned into the list of the keys of T, which the editor needs.
export const ts = () => typescript({
  noEmitOnError: false,
  compilerOptions: { noEmit: false },
  transformers: { before: [{ type: 'program', factory: program => keysTransformer(program) }] },
});

// The release build: dist/platinum-weather-card.js, minified. The icon packs beside it are written by scripts/build-icons.mjs
// (npm run rollup runs both). For a dev server see rollup.config.dev.mjs.
export default [
  {
    input: 'src/platinum-weather-card.ts',
    output: {
      file: 'dist/platinum-weather-card.js',
      format: 'es',
      inlineDynamicImports: true,
    },
    plugins: [
      nodeResolve(),
      commonjs(),
      ts(),
      json(),
      terser(),
    ],
  },
];
