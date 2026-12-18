import typescript from 'rollup-plugin-typescript2';
import keysTransformer from 'ts-transformer-keys/transformer';
import commonjs from 'rollup-plugin-commonjs';
import nodeResolve from 'rollup-plugin-node-resolve';
import serve from 'rollup-plugin-serve';
import json from '@rollup/plugin-json';
import { writePacks } from './scripts/build-icons.mjs';

// npm start: the card and its icon packs in dev/, not minified, rebuilt on every change to src/ and served on port 5000.
// dev/ is ignored by git, so dist/ only ever changes in a release build. Point a resource of a test instance at
// http://<this machine>:5000/platinum-weather-card.js to try it. PORT=<n> npm start serves on another port.
export default {
  input: 'src/platinum-weather-card.ts',
  output: {
    file: 'dev/platinum-weather-card.js',
    format: 'es',
    inlineDynamicImports: true,
    sourcemap: true,
  },
  watch: {
    include: './src/**',
    clearScreen: false,
  },
  plugins: [
    { name: 'icon-packs', buildStart() { writePacks('dev'); } },
    nodeResolve({}),
    commonjs(),
    typescript({ check: false, transformers: [service => ({
      before: [ keysTransformer(service.getProgram()) ],
      after: []
    })] }),
    json(),
    serve({
      contentBase: './dev',
      host: '0.0.0.0',
      port: Number(process.env.PORT) || 5000,
      allowCrossOrigin: true,
      headers: {
        'Access-Control-Allow-Origin': '*',
      },
    }),
  ],
};
