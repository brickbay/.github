# .github

Organization profile and the Brickbay landing site for [brickbay.dev](https://brickbay.dev).

## Static site

`site/` is a dependency-free static landing page (HTML, CSS, JS, SVG diagrams, and animated GIFs). It explains
what bricks are, how organization tenants fit the model, why standard components save AI agents
tokens, and how `bricks-spec` keeps every brick legible to machines. It includes a brick assembly GIF,
diagram illustrations, and before/after agent GIFs showing streamed code and
token usage.

```text
make site-build   # copies site/ to _site/
make site-serve   # builds and serves _site/ on http://localhost:8080
```

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) builds `_site/` and deploys it to GitHub
Pages on pushes to `main` that touch `site/`, the workflow, or the Makefile. The site targets the
apex domain `brickbay.dev` via [`site/CNAME`](site/CNAME): enable Pages with GitHub Actions as the
source, point the `brickbay.dev` DNS record at GitHub Pages, and set the custom domain in repo
Settings -> Pages.

Subproject sites stay in their own repositories on subdomains (`registry.brickbay.dev` in
`bricks-registry`); this repository owns the apex landing page.

## Organization profile

[`profile/README.md`](profile/README.md) is the public organization profile shown at
[github.com/brickbay](https://github.com/brickbay).
