# Grades.com reviews for Docusaurus

Show your Google reviews and reviews from other sites on a Docusaurus site with a Grades.com review widget. Add the
plugin, put one component in a page or an MDX file, and new reviews appear on their own, with no rebuild.

The component renders one empty element at build time and in the browser, and the Grades.com script fills it. It
works in React pages, Markdown/MDX docs and blog posts, and with client-side navigation.

## Layouts

Choose the design in Grades.com; the component shows whichever one you pick:

- Rating badge
- Review button
- Carousel
- Grid
- List with replies
- Spotlight quote
- Floating badge

See them all at [grades.com/widgets](https://www.grades.com/widgets).

## Requirements

- Docusaurus 3 (tested with Docusaurus 3.10 and React 19)
- A Grades.com plan with Review Widgets (Starter and up; new accounts get a 14-day free trial)

## Install

```sh
npm install docusaurus-plugin-grades-reviews
```

Add it to `docusaurus.config.js`:

```js
export default {
  // ...
  plugins: ['docusaurus-plugin-grades-reviews'],
};
```

## Get your widget code

1. In Grades.com, open [my.grades.com > Review Widgets](https://my.grades.com/review-widgets).
2. Choose a design, adjust it and save it.
3. Copy the widget id from the embed code (`data-widget-id="..."`).

## Use it

In an MDX file (a doc, a blog post or a page):

```mdx
import GradesReviews from '@theme/GradesReviews';

## What our customers say

<GradesReviews widget="YOUR_WIDGET_ID" />
```

In a React page:

```jsx
import React from 'react';
import Layout from '@theme/Layout';
import GradesReviews from '@theme/GradesReviews';

export default function Reviews() {
  return (
    <Layout title="Reviews">
      <GradesReviews widget="YOUR_WIDGET_ID" />
    </Layout>
  );
}
```

The component renders one empty element for the widget. The plugin adds the Grades.com loader script
(`https://app.grades.com/embed/widget.js`) once, at the end of every page; it is small, cached, and does nothing on
pages without a widget.

To use `<GradesReviews>` in every MDX file without an import, add it to your MDX components
([swizzle](https://docusaurus.io/docs/markdown-features/react#mdx-component-scope) `@theme/MDXComponents`):

```js
// src/theme/MDXComponents.js
import MDXComponents from '@theme-original/MDXComponents';
import GradesReviews from '@theme/GradesReviews';

export default { ...MDXComponents, GradesReviews };
```

### A widget described by a layout and a key

If your embed code has a publishable key (`data-key="gk_pub_..."`) instead of a widget id, give the layout and the
key. React reserves the prop name `key`, so the prop is `publishableKey` (a `gk_` value given as `widget` works
too). Any other setting in the embed code can be given as a prop, without the `data-` prefix:

```jsx
<GradesReviews type="carousel" publishableKey="gk_pub_..." theme="dark" />
<GradesReviews type="grid" publishableKey="gk_pub_..." showRatingWord />
```

`showRatingWord` becomes `data-show-rating-word="true"`; snake_case works too. Settings you do not give keep their
value from Grades.com.

## Props

| Prop | What it does |
| --- | --- |
| `widget` | The saved widget id from Grades.com. Shows the widget with all its saved settings. |
| `publishableKey` | A publishable website key, for a widget described by `type` and settings. |
| `type` | The layout, such as `carousel`, `grid`, `list`, `badge` or `pill`. Defaults to `saved` with a widget id and `carousel` with a key. |
| `options` | An object of more settings, if you prefer it to separate props. |
| `className`, `style`, `id` | Go on the widget element as usual. |
| anything else | Becomes a `data-` setting of the widget, such as `theme="dark"`. |

A widget with neither `widget` nor `publishableKey` throws a clear error instead of rendering nothing.

## Plugin options

```js
export default {
  plugins: [
    // Set loader to false when your site already loads https://app.grades.com/embed/widget.js.
    ['docusaurus-plugin-grades-reviews', { loader: true }],
  ],
};
```

## Notes

- The script puts the widget inside the element, often before React hydrates the page. The component tells React
  to leave the element's content alone, so there is no hydration warning and the widget is not redrawn.
- A floating badge sits in a corner of the window, so put it in a layout (a swizzled `@theme/Layout` or `Root`)
  rather than a single page: it stays on screen after client-side navigation.
- TypeScript: add `/// <reference types="docusaurus-plugin-grades-reviews" />` to a `.d.ts` file for the
  `@theme/GradesReviews` types.

## Privacy and security

The plugin needs no API key. A widget id or a publishable key only reads public reviews. Only `data-` attributes are
written, and React escapes their values. The visitor's browser loads the widget from app.grades.com; if your site
uses a Content-Security-Policy, allow `script-src https://app.grades.com` and `frame-src https://app.grades.com`.

## Tests

```sh
npm install
npm test
```

The tests check the exact markup for every case, hydrate a page in jsdom after the widget's frame was added, and
build a small Docusaurus site in `fixture/` (a React page and an MDX page) with `docusaurus build`.

## Support

- Integrations: [grades.com/integrations](https://www.grades.com/integrations)
- Help: support@grades.com
- Bugs: [GitHub issues](https://github.com/smart-sites/docusaurus-plugin-grades-reviews/issues)

## License

MIT; see `LICENSE`. The widget loaded from app.grades.com is part of the Grades.com service and is covered by the
[Grades.com Terms](https://www.grades.com/terms), not by this license.
