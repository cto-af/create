import {defineConfig, globalIgnores} from 'eslint/config';
import es6 from '@cto.af/eslint-config/es6.js';
import ts from '@cto.af/eslint-config/ts.js';

export default defineConfig(
  globalIgnores(['test/**']),
  es6,
  ts,
  {
    files: ['template/tsconfig.base.json'],
    language: 'json/jsonc',
    languageOptions: {allowTrailingCommas: true},
  },
  {
    files: [
      'template/**/*',
    ],
    rules: {
      'jsdoc/imports-as-dependencies': 'off',
      'n/no-missing-import': 'off',
    },
  }
);
