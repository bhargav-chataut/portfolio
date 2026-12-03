# Portfolio Design

## Design philosophy

Apple-inspired minimalism, precise alignment, generous but deliberate whitespace, balanced visual density, and consistent visual hierarchy. Prioritize clarity, real work and evidence over decoration. Avoid inflated credentials, fabricated metrics, generic AI imagery, excessive shadows, glass effects, scroll hijacking, custom cursors and unnecessary loading screens.

## Page structure

A single responsive scrolling page, in this order:

1. Personal introduction
2. Projects
3. Professional experience
4. Writing
5. Contact
6. Flappy Bird Easter egg

No standalone Research or Lab section for now. Reconsider only when substantial documented experimental work exists. No internal project detail pages or separate blog pages.

## Visual system

- Follow the visitor's system light/dark preference by default; provide manual theme switching.
- Design both themes intentionally, with neutral surfaces, strong contrast and restrained accents.
- Prefer refined sans-serif typography with monospace for technical annotations and code.
- Use consistent spacing, understated borders, subtle corners and minimal shadows.
- Use purposeful, restrained motion and respect reduced-motion preferences.
- Exact fonts, color tokens, spacing, dimensions and responsive breakpoints remain adjustable during visual testing.

## Navigation

Use a lightweight sticky navigation bar with anchor links to major sections, a theme control and a compact mobile navigation treatment. Active-section indication and smooth scrolling are proposed defaults; respect reduced-motion settings and keyboard navigation.

## Personal introduction

- Introduce the person first, not an inflated professional or research title.
- Communicate genuine interests, curiosity and what is being built.
- Use an actual photograph, not an AI-generated portrait.
- Prefer a subtle rectangular portrait treatment rather than a circular avatar.
- Use a compact hero, targeting approximately 65–75% of the desktop viewport, so the beginning of the projects section is visible where practical.
- Include direct access to work and relevant social/contact links.
- Final copy, photograph crop and dimensions will be validated with real content.

## Projects

Present a clean gallery with real project screenshots, demonstrations or technical graphics.

Each item contains a thumbnail, project title, one or two lines of description, a GitHub link and a live demo link where available. Clicking a project leads to its GitHub repository. Do not add internal case-study pages, detail overlays or expandable project descriptions.

Proposed responsive defaults: two columns on desktop, one on mobile, consistent 16:9 thumbnails, understated styling and subtle hover/focus feedback. Verify project descriptions, assets and links before publication.

## Professional experience

Place experience above writing. Use compact entries with actual organization logos where appropriate, organization names, roles, dates, concise contributions and verifiable achievements. Link supporting work where publicly shareable. Avoid elaborate timelines and lengthy résumé-style text. Education placement remains open until content is reviewed.

## Writing

Use a clean editorial index with concise article titles and optional topic, reading time and summary.

- Articles are collapsed by default.
- Clicking a title expands the complete article inline; clicking again contracts it.
- Provide a collapse control at the end of long articles.
- Keep readers on the same page; no redirects, overlays or separate article pages.
- Support mathematical equations, syntax-highlighted code, images, technical diagrams, embedded videos, interactive demonstrations and references as appropriate.
- Maintain comfortable reading width and defer heavy media until needed.
- Proposed usability defaults: one expanded article at a time and sensible scroll restoration when collapsing.
- Use accessible disclosure controls and keyboard interaction.

Publish genuine knowledge and learning notes without implying original research where none exists.

## Contact

Keep contact simple: direct email, GitHub, LinkedIn and downloadable CV links. No contact form or unnecessary backend.

## Easter egg: Flappy Bird

Place the experiment last. Use the classic pixel-art Flappy Bird aesthetic with a daytime environment in light mode and a nighttime environment in dark mode. Use original or appropriately licensed assets. Keep surrounding controls and leaderboard consistent with the portfolio's minimalist visual system. No intrusive audio or pop-ups.

### Intended behavior

- One learning run per participating visitor, intended to begin on entry subject to the architecture and consent model.
- Assign a unique sequential bird number.
- Share learning across visitors.
- Show the current bird as a solid pixel-art sprite with a dotted flight trajectory.
- Show the best-performing bird as a translucent ghost sprite WITHOUT a trajectory.
- Only the current bird has a dotted path, in both live runs and replays.
- While a run is active, offer Fast forward and End run controls.
- After completion or manual termination, offer replay of the actual recorded trajectory or recorded portion, respectively. Replay does not initiate another learning run.
- Show a pixel-art score counter and a top-three all-time leaderboard with bird numbers and scores.
- Never display fabricated live scores, trajectories or learning results.

Training infrastructure, visitor participation/consent, persistence, concurrent runs, leaderboard eligibility, fair comparison, free-hosting feasibility and asset licensing require verification in architecture and implementation. The visual requirements do not establish that these technical capabilities already exist.

## Responsive design, accessibility and performance

Maintain the same visual identity and content hierarchy across desktop and mobile. Ensure readable typography, sufficient contrast, visible keyboard focus, accessible controls, meaningful alternative text and reduced-motion support. Optimize images, reserve media dimensions to avoid layout shifts and defer nonessential media and computation. The core portfolio must not depend on the game or a blocking backend request to render.

## Validation

Build incrementally. Run, inspect visually, test interactions, refine and commit each stage before proceeding. Validate both themes, desktop and mobile layouts, navigation, project links, article expansion/collapse, contact links and the Easter egg's live/replay states. Use real content and measured results rather than placeholders in the published portfolio.

## Open decisions

Exact typography, palette, spacing, breakpoints, portrait treatment, final copy, education placement and proposed interaction defaults remain subject to visual validation. Flappy Bird architecture and asset licensing are not yet verified.
