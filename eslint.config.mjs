import tseslint from 'typescript-eslint';

// ESLint 9, flat config. The same rules as the old .eslintrc.js: the recommended set of typescript-eslint, plus a looser
// set for the tests.
export default tseslint.config(
  { ignores: ['dist/', 'dev/', 'coverage/', 'node_modules/'] },
  ...tseslint.configs.recommended,
  {
    rules: {
      // typescript-eslint 5 left the error of a catch alone; 8 flags it by default
      '@typescript-eslint/no-unused-vars': ['error', { caughtErrors: 'none' }],
    },
  },
  {
    files: ['test/**/*.ts'],
    rules: {
      // the tests reach into the card: a non-null assertion on a query, or an any for a private field, is how they read it
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      // an argument a stub has to take, or a key left out of a copy with a rest, is named with a leading underscore
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_', ignoreRestSiblings: true, caughtErrors: 'none' }],
    },
  },
);
