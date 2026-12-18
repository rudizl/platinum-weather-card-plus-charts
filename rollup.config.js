import typescript from 'rollup-plugin-typescript2';
import keysTransformer from 'ts-transformer-keys/transformer';
import commonjs from 'rollup-plugin-commonjs';
import nodeResolve from 'rollup-plugin-node-resolve';
import { terser } from 'rollup-plugin-terser';
import json from '@rollup/plugin-json';

// The release build: dist/platinum-weather-card.js, minified. The icon packs beside it are written by scripts/build-icons.mjs
// (npm run rollup runs both). For a dev server see rollup.config.dev.js.
export default [
  {
    input: 'src/platinum-weather-card.ts',
    output: {
      file: 'dist/platinum-weather-card.js',
      format: 'es',
      inlineDynamicImports: true,
    },
    plugins: [
      nodeResolve({}),
      commonjs(),
      typescript({ check: false, transformers: [service => ({
        before: [ keysTransformer(service.getProgram()) ],
        after: []
      })] }),
      json(),
      terser(),
    ],
  },
];
