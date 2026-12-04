# Personal Portfolio V2

## Vision

A high-performance personal portfolio bringing together AI research, engineering, professional experience, technical knowledge and interactive experiments.

The portfolio prioritizes substance over decoration, demonstrating capabilities through real work, scientific understanding and verifiable evidence.

## Target Audience

- Academic researchers and professors.
- AI engineers and research scientists.
- Recruiters and hiring managers.
- Founders and potential collaborators.

The experience must remain accessible to general audiences while providing meaningful technical depth for specialists.

## Core Objectives

- Demonstrate technical competence through real projects, source code, demonstrations and experimental results.
- Showcase AI research, scientific interests and ongoing research progress.
- Share knowledge through technical blogs, equations, illustrations, code and embedded educational videos.
- Establish professional credibility through verifiable work experience.
- Deliver a refined, minimalist and cohesive visual experience.
- Achieve near-instant loading and excellent responsiveness.
- Provide a memorable, continuously learning Flappy Bird experiment.
- Maintain sustainable, preferably zero-cost hosting.

## Guiding Principles

- Substance over decoration.
- Evidence over claims.
- Clarity over complexity.
- Performance over unnecessary visual effects.
- Technical depth without overwhelming visitors.
- Sophisticated engineering with a simple user experience.
- Incremental development with functional and visual verification.

## Project Status

Ground-up rebuild on the `portfolio-v2` branch. The original portfolio remains preserved on `main`.

## Documentation

| Document | Purpose |
|---|---|
| [AGENTS.md](AGENTS.md) | Development instructions and engineering rules |
| [DESIGN.md](docs/DESIGN.md) | Visual identity and visitor experience |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | Technical architecture and engineering decisions |
| [ROADMAP.md](docs/ROADMAP.md) | Implementation milestones and acceptance criteria |
| [PROGRESS.md](docs/PROGRESS.md) | Development progress and verification records |

## Development and Deployment

Use Node.js 22.23.4 or newer (a supported even-numbered release) and npm 9.6.5 or newer. If using nvm, run `nvm install` and `nvm use` from this directory to use `.nvmrc`.

The installed Astro 7.4.14 package requires Node >=22.23.4. The system Node v22.23.1 is too old. This workspace has Node v22.23.5 installed in ignored `.tools/node`; activate it in each terminal before running npm:

```sh
export PATH="$PWD/.tools/node/node_modules/.bin:$PATH"
node --version
```

Run this from the repository directory. On another machine, use nvm as above, or install the same workspace-local runtime with `npm install --prefix .tools/node --no-save --package-lock=false node@22.23.5`. This does not change the system installation or application dependencies. In a restricted environment, set `ASTRO_TELEMETRY_DISABLED=1` if Astro cannot write its telemetry configuration.

Run commands from the repository directory containing `package.json`:

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro, normally http://localhost:4321. Astro runs the server in the background; stop it with `npm run dev -- stop` (or `npm run preview -- stop` for the preview server).

| Command | Purpose |
|---|---|
| `npm run dev` | Start the local development server with live reload |
| `npm run check` | Check Astro templates and TypeScript |
| `npm run build` | Run type checks and generate the static site in `dist/` |
| `npm run preview` | Serve the production build locally; run `build` first |
| `npm test` | Run desktop/mobile Chromium checks against preview on port 4322 |

Milestone 1 provides the approved directory structure. Empty directories are retained with `.gitkeep` files. Milestone 2 adds centralized native CSS tokens, typography, spacing, responsive layouts, accessible focus, reduced-motion support and persistent system/light/dark appearance. Milestone 3 replaces the root specimen with sticky desktop/mobile navigation and an introduction layout. Name, introduction, professional focus and the actual portrait are awaiting owner input; the homepage remains noindex. Projects, Experience, Writing and Contact are anchor destinations only, with later content milestones unimplemented. System fonts require no downloads. JavaScript handles theme and navigation enhancements; without it, system-aware CSS and visible navigation links remain available.

Astro is the only application dependency. `@astrojs/check` and TypeScript provide development-time validation; the compiler stays within the checker's supported TypeScript major versions. Playwright is a development-only dependency for theme, accessibility and responsive regression checks. Generated output, dependencies and local environment files are ignored by Git.

To reproduce browser validation with the compatible Node runtime active:

```sh
npx playwright install chromium
npm run build
npm run preview -- --host 127.0.0.1 --port 4322
npm test
npm run preview -- stop
```

Tests capture full-page light/dark desktop/mobile screenshots under ignored `test-results/screenshots/`. The suite covers persistence, system changes, cross-tab updates, unavailable storage, invalid stored preferences, no-JavaScript rendering, keyboard focus, reduced motion, contrast and narrow layouts with enlarged text. Navigation checks cover anchors clearing the sticky header, active sections, mobile menu keyboard/Escape behavior, resizing, no-JavaScript links and desktop hero proportions. Mobile uses Chromium emulation; this does not replace physical-device or Safari testing.

Deployment procedures will be documented in the deployment milestone. No hosting or backend setup is required for local development.
