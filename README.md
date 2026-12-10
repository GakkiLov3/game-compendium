# CAT Companion

Bilingual (EN / 中文) companion site for the XJTLU modules **CAT105TC**, **CAT204TC** and
**CAT207TC**. It holds the material a 13-week or 26-week module cannot fit in — the maths
under a shader, the vocabulary of VR, the references that are faster to look up than to
ask about.

The site is built with [Astro](https://astro.build/) and
[Starlight](https://starlight.astro.build/), and counts page views with
[GoatCounter](https://www.goatcounter.com/).

## Local preview

```bash
npm install
npm run dev        # http://localhost:4321/cat-companion/
```

## Build

```bash
npm run build && npm run check:links
```

`check:links` verifies every internal link in `dist/` resolves to a built page — that is
what CI runs, so a broken relative link fails the deploy instead of reaching students.

## Deploy

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site and
publishes it to GitHub Pages via Actions.

Before the first deploy, set **Settings → Pages → Build and deployment → Source** to
**GitHub Actions**.

## Adding a page

Every page is a pair of files with the same path, one per locale:

```
src/content/docs/maths/vectors-and-dot-product.md
src/content/docs/zh/maths/vectors-and-dot-product.md
```

Each needs a `title` in its frontmatter, then one line in the `sidebar` array of
`astro.config.mjs`:

```js
{ slug: 'maths/vectors-and-dot-product' },
```

Link between pages with relative paths to the source file (`../glossary/index.md`); the
same link works in both languages.

## Conventions

See [AGENTS.md](AGENTS.md) for the content boundary, the bilingual rules and the
maintenance workflow.
