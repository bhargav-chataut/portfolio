# Bhargav Chataut Portfolio

Modern portfolio built with React, TypeScript, Vite, Framer Motion, and Lucide icons.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

## Deploy

This repository includes a GitHub Pages workflow at `.github/workflows/deploy.yml`.
Enable **Settings > Pages > Source: GitHub Actions** once, then pushes to `main` will deploy automatically.

<!-- deployment refresh 2026-10-14 -->

## Writing

Five complete articles are checked into `src/content/articles/`. Each `.md` file
uses Markdown's HTML syntax to retain the original Medium headings, captions,
lists, links, and code without a lossy conversion. The reader loads these trusted,
sanitized files on demand. Original images are in `public/articles/`; publication
metadata and reading estimates (220 words/minute) are in `src/data/articles.json`.
No Medium API is needed at runtime. Hash routes such as
`#/writing/rag-101-part-2-deep-dive-into-retrieval` work on GitHub Pages and survive
refreshes. The existing deployment sync still updates GitHub projects and lists
new Medium posts; it never overwrites the local full-text archive.

To deliberately refresh the archive, download the public feed and run:

```bash
curl -L --fail 'https://medium.com/feed/@bhargavchataut101' -o /tmp/medium.xml
python3 scripts/import-medium.py /tmp/medium.xml
```

Review article and image diffs before committing. The importer rejects unknown
markup, keeps prose and code verbatim, removes Medium's tracking pixel, and
copies images from Medium's image host. There are no standalone LaTeX equations
in the current articles; inline mathematical text is retained exactly.

## Résumé

The original PDF is at `public/Bhargav_Chataut_Resume.pdf`. Replace that file to
update the résumé. Clicking Résumé opens a full-screen native modal; PDF.js and
its local worker load only on demand. Pages render directly from the PDF, with
an aligned text-selection layer. Zoom, download, new-tab, Escape, focus return,
and a direct-download error fallback are supported. The PDF never receives the
portfolio's dark-mode colors. All assets honor Vite's `/portfolio/` base path.

## Hidden laboratory

The footer's small diamond opens a separately loaded particle game. Space or
tap flaps; the personal best is stored in the browser. The agent learns a tabular
Q-function from discretized distance, vertical offset, and velocity, using
ε-greedy exploration, α=0.18, and γ=0.97. Training and human play share physics.
The displayed learning curve uses recent ten-episode means. Training is local
to the current visit and stops when the modal closes. `npm test` verifies physics
and a seeded 5,000-episode learning run against a no-flap baseline.

## Design assets

The terrain, research cycle, and fallback project diagrams are original Canvas
and SVG graphics. Organization logos are sourced from
[CodePath](https://www.codepath.org/) and
[Optimal Answers](https://optimalanswers.com/) and stored in
`public/organizations/`. Existing repository screenshots and integrations remain
in use. The terrain pauses off screen and respects reduced motion; the research
animation and footer pulse also respect reduced motion.
