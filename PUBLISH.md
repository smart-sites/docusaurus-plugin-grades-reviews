# Publishing docusaurus-plugin-grades-reviews

npm trusted publishing (no stored token, with provenance) can only be attached to a package that already exists,
so the first release is manual. Everything after that is a tag push.

## One time

1. Check out the repo at the commit to release and run the tests:
   ```sh
   npm ci && npm test
   npm pack --dry-run        # should list only index.js, index.d.ts, theme.d.ts, widget.js, theme/GradesReviews/index.js, README.md, LICENSE, package.json
   ```
2. Sign in and publish the first version by hand (security key):
   ```sh
   npm publish --access public --provenance=false --auth-type=web
   ```
   (`--provenance=false` because provenance needs a CI runner; the later releases from GitHub Actions carry it.)
3. On npmjs.com open the package > Settings > Trusted Publisher > GitHub Actions, and enter:
   - Organization or user: `smart-sites`
   - Repository: `docusaurus-plugin-grades-reviews`
   - Workflow filename: `publish.yml`
   - Environment name: `npm`
4. The GitHub environment `npm` already exists in the repo (Settings > Environments). No secrets are needed.
5. Optional but recommended: in the package's Settings > Publishing access choose "Require two-factor
   authentication and disallow tokens".

## Every later release

```sh
npm version patch        # or minor / major; this commits and creates the vX.Y.Z tag
git push --follow-tags
```

The `Publish` workflow checks the tag matches `package.json`, runs the tests and publishes with provenance.

## Listings (only after the package is on npm)

The Docusaurus site no longer takes pull requests for third-party plugins: its Community > Resources page sends
authors to the "Plugins, Themes, Presets and Libs" category of the Docusaurus GitHub Discussions, and to the
community list Awesome Docusaurus.

1. Awesome Docusaurus: the branch is already pushed to the mikemelen fork (one line under Plugins > Media display).
   Open the pull request:
   ```sh
   gh pr create --repo webbertakken/awesome-docusaurus --head mikemelen:add-docusaurus-plugin-grades-reviews --base main --title "Add docusaurus-plugin-grades-reviews to Media display" --body-file docs/awesome-docusaurus-pr.md
   ```
2. Docusaurus Discussions (category "Plugins, Themes, Presets and Libs"), text in `docs/docusaurus-discussion.md`:
   ```sh
   gh api graphql -f query='mutation($repo:ID!,$cat:ID!,$title:String!,$body:String!){createDiscussion(input:{repositoryId:$repo,categoryId:$cat,title:$title,body:$body}){discussion{url}}}' -f repo=MDEwOlJlcG9zaXRvcnk5NDkxMTE0NQ== -f cat=DIC_kwDOBag6qc4DK-Kp -f title="docusaurus-plugin-grades-reviews: Grades.com review widgets in pages and MDX" -F body=@docs/docusaurus-discussion.md
   ```
