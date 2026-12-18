**docusaurus-plugin-grades-reviews** shows Google reviews and reviews from other sites on a Docusaurus site with a Grades.com review widget (rating badge, carousel, grid, list, spotlight quote, floating badge).

- npm: https://www.npmjs.com/package/docusaurus-plugin-grades-reviews
- Source (MIT): https://github.com/smart-sites/docusaurus-plugin-grades-reviews

```js
// docusaurus.config.js
export default {
  plugins: ['docusaurus-plugin-grades-reviews'],
};
```

```mdx
import GradesReviews from '@theme/GradesReviews';

<GradesReviews widget="YOUR_WIDGET_ID" />
```

It adds a `@theme/GradesReviews` component that renders one empty element at build time, and adds the widget's script once per page. The component leaves the widget's content alone during hydration, so there are no hydration warnings, and it works with client-side navigation. No API key is needed. Tested with Docusaurus 3.10 and React 19, including a real `docusaurus build` with a React page and an MDX page.
