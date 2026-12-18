/**
 * Grades.com reviews for Docusaurus.
 *
 *   // docusaurus.config.js
 *   plugins: ['docusaurus-plugin-grades-reviews'],
 *
 *   // any page or MDX file
 *   import GradesReviews from '@theme/GradesReviews';
 *   <GradesReviews widget="SAVED_WIDGET_ID" />
 *
 * The plugin adds the GradesReviews theme component and the Grades.com loader script once at the end of every page.
 */

import { fileURLToPath } from 'node:url';
import { LOADER_URL } from './widget.js';

export default function pluginGradesReviews(context, options) {
  const loader = !options || options.loader !== false;

  return {
    name: 'docusaurus-plugin-grades-reviews',

    getThemePath() {
      return fileURLToPath(new URL('./theme', import.meta.url));
    },

    injectHtmlTags() {
      if (!loader) return {};

      return {
        postBodyTags: [{ tagName: 'script', attributes: { src: LOADER_URL, defer: true } }],
      };
    },
  };
}

/** Checks the plugin options in docusaurus.config.js. */
export function validateOptions({ options }) {
  const result = { ...options };

  if (result.loader === undefined) result.loader = true;

  if (typeof result.loader !== 'boolean') {
    throw new Error('docusaurus-plugin-grades-reviews: "loader" must be true or false.');
  }

  return result;
}
