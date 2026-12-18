// Builds the small site in fixture/ with `docusaurus build` and checks the pages it writes.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../fixture', import.meta.url));
const require = createRequire(import.meta.url);
const LOADER = '<script src="https://app.grades.com/embed/widget.js" defer="defer">';

test('docusaurus build renders the widgets in a page and in MDX, with the loader', { timeout: 300000 }, () => {
  const bin = path.join(path.dirname(require.resolve('@docusaurus/core/package.json')), 'bin', 'docusaurus.mjs');
  execFileSync(process.execPath, [bin, 'build', root, '--no-minify'], { stdio: 'pipe', env: { ...process.env, CI: 'true' } });

  const home = readFileSync(path.join(root, 'build', 'index.html'), 'utf8');
  assert.ok(home.includes('<div class="grades-widget" data-grades-widget="saved" data-widget-id="3f2b8c1e-9a47-4d6b-8e21-5c7a0d9b4f10"></div>'));
  assert.ok(home.includes('<span class="grades-widget" data-grades-widget="pill" data-key="gk_pub_demo" data-theme="dark" data-show-rating-word="true"></span>'));
  assert.equal(home.split(LOADER).length - 1, 1);
  assert.ok(home.indexOf(LOADER) > home.indexOf('data-grades-widget="pill"'));

  const mdx = readFileSync(path.join(root, 'build', 'mdx', 'index.html'), 'utf8');
  assert.ok(mdx.includes('<div class="grades-widget" data-grades-widget="grid" data-key="gk_pub_demo"></div>'));
  assert.equal(mdx.split(LOADER).length - 1, 1);
});
