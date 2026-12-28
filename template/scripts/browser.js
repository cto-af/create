import {copyFileSync, cpSync, readdirSync, rmSync, writeFileSync} from 'node:fs';
import {join, relative} from 'node:path';

const out = 'docs/test';
const vendor = 'node_modules/qunit';

rmSync(out, {recursive: true, force: true});
cpSync('lib', `${out}/lib`, {recursive: true});
copyFileSync('test/index.html', `${out}/index.html`);
copyFileSync(`${vendor}/LICENSE.txt`, `${out}/LICENSE.txt`);
copyFileSync(`${vendor}/qunit/qunit.css`, `${out}/qunit.css`);
copyFileSync(`${vendor}/qunit/esm/qunit.module.js`, `${out}/qunit.module.js`);

// Incremental builds can leave JavaScript behind after a source is deleted.
const files = readdirSync('test', {recursive: true, withFileTypes: true})
  .filter(entry => entry.isFile() && entry.name.endsWith('.ts') && !entry.name.endsWith('.d.ts'))
  .map(entry => relative('test', join(entry.parentPath, entry.name)).replace(/\.ts$/u, '.js'));

for (const file of files) {
  cpSync(`.build/test/${file}`, `${out}/${file}`);
}

const imports = files
  .map(file => file.replaceAll('\\', '/'))
  .filter(file => file.endsWith('.test.js'))
  .sort()
  .map(file => `import ${JSON.stringify(`./${file}`)};`);

writeFileSync(`${out}/suite.js`, imports.join('\n'));
