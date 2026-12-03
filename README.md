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

Milestone 1 provides a minimal page and the approved directory structure. Empty directories are retained with `.gitkeep` files. The CSS files are reserved for Milestone 2; no design foundation has been implemented yet. There is no application logic requiring unit tests at this stage.

Astro is the only application dependency. `@astrojs/check` and TypeScript provide development-time validation; the compiler stays within the checker's supported TypeScript major versions. Generated output, dependencies and local environment files are ignored by Git.

Deployment procedures will be documented in the deployment milestone. No hosting or backend setup is required for local development.
