# .github

Organization profile and the Brickbay landing site for [brickbay.dev](https://brickbay.dev).

## Landing site

`site/` is a hash-routed single-page app built with the `bricks-html` renderers, styled by
`bricks-css` tokens and components, and wired with `bricks-js` controllers (`createHashRouter`,
`createTheme`):

- Routes: `#/` (overview and how a brick works), `#/tenants`, `#/tokens` (why bricks),
  `#/standards` (spec, manifest accordion, build steps).
- `site/assets/pages.js` renders every page with bricks-html (`pageIntro`, `sectionHeading`,
  `panel`, `badge`, `list`, `accordion`, `divider`, `button` classes) and keeps the existing SVG
  diagrams, brick assembly GIF, and before/after agent GIFs.
- `site/assets/app.js` owns the shell (skip link, topbar nav, theme toggle, footer), the hash
  router subscription, and accordion keyboard/click behavior.
- `scripts/build-site.mjs` copies `site/` and bundles the compiled `bricks-html` dist, the 18
  `bricks-js` package builds, and the `bricks-css` folders into `_site/`.

```text
make site-deps    # install + build the sibling bricks-js and bricks-html repos
make site-build   # node scripts/build-site.mjs -> _site/
make site-serve   # builds and serves _site/ on http://localhost:8080
```

`scripts/build-site.mjs` resolves sibling repos from `../bricks-<name>` (local workspace),
`vendor/bricks-<name>` (Actions checkout), or `BRICKS_<NAME>_DIR` env overrides.

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) checks out `bricks-html`,
`bricks-css`, and `bricks-js` into `vendor/`, builds them, assembles `_site/`, and deploys to
GitHub Pages on pushes to `main` that touch `site/`, `scripts/`, the workflow, or the Makefile.
The site targets the apex domain `brickbay.dev` via [`site/CNAME`](site/CNAME): enable Pages with
GitHub Actions as the source, point the `brickbay.dev` DNS record at GitHub Pages, and set the
custom domain in repo Settings -> Pages.

Subproject sites stay in their own repositories on subdomains (`registry.brickbay.dev` in
`bricks-registry`); this repository owns the apex landing page.

## Organization profile

[`profile/README.md`](profile/README.md) is the public organization profile shown at
[github.com/brickbay](https://github.com/brickbay).
