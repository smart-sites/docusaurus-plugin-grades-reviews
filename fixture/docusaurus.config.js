// A small Docusaurus site that uses the plugin from this repository (by path) and the packages installed in the
// repository root.
module.exports = {
  title: 'Grades.com reviews fixture',
  url: 'https://example.com',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  plugins: ['@docusaurus/plugin-content-pages', require.resolve('..')],
};
