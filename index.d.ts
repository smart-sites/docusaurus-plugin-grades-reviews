/// <reference path="./theme.d.ts" />
import type { LoadContext, Plugin } from '@docusaurus/types';

export interface PluginOptions {
  /** Add the Grades.com loader script to every page. Set to false when the site already loads it. Default true. */
  loader?: boolean;
}

export default function pluginGradesReviews(context: LoadContext, options: PluginOptions): Plugin<void>;

export function validateOptions(input: { options: PluginOptions }): Required<PluginOptions>;
