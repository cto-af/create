import {defineConfig} from 'hostlocal/config';

export default defineConfig({
  dir: 'docs/test',
  initial: true,
  exec: 'npm run ts',
  glob: [
    'src/**/*.ts',
    'src/tsconfig.json',
    'tsconfig*.json',
    'test/**/*',
    'scripts/browser.js',
  ],
});
