import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import path from 'node:path';
import pluginGradesReviews, { validateOptions } from '../index.js';

test('the plugin adds the theme component', () => {
  const plugin = pluginGradesReviews({}, { loader: true });

  assert.equal(plugin.name, 'docusaurus-plugin-grades-reviews');
  assert.ok(existsSync(path.join(plugin.getThemePath(), 'GradesReviews', 'index.js')));
});

test('the loader script is added once at the end of the body', () => {
  assert.deepEqual(pluginGradesReviews({}, { loader: true }).injectHtmlTags(), {
    postBodyTags: [{ tagName: 'script', attributes: { src: 'https://app.grades.com/embed/widget.js', defer: true } }],
  });
});

test('loader: false adds nothing', () => {
  assert.deepEqual(pluginGradesReviews({}, { loader: false }).injectHtmlTags(), {});
});

test('options: loader defaults to true and must be a boolean', () => {
  assert.deepEqual(validateOptions({ options: { id: 'default' } }), { id: 'default', loader: true });
  assert.deepEqual(validateOptions({ options: { id: 'default', loader: false } }), { id: 'default', loader: false });
  assert.throws(() => validateOptions({ options: { loader: 'yes' } }), /true or false/);
});
