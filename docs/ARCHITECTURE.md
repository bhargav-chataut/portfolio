# Portfolio V2 — Architecture

## 1. Engineering principles

- Simplicity over unnecessary complexity.
- Static-first architecture.
- Minimal dependencies.
- Zero recurring infrastructure costs.
- Performance, accessibility and maintainability.
- Evidence of engineering ability through working implementations.
- The portfolio must remain functional independently of the learning agent.

## 2. Technology stack

| Component | Technology |
|---|---|
| Framework | Astro |
| Language | TypeScript |
| Styling | Native CSS |
| Content management | Astro Content Collections |
| Structured content | YAML |
| Technical writing | MDX |
| Mathematical rendering | KaTeX |
| Game rendering | Canvas API |
| Static hosting | Cloudflare Pages |
| Backend | Cloudflare Workers |
| Database | Cloudflare D1 |
| Learning algorithm | Tabular Q-learning |
| Unit testing | Vitest |
| Browser testing | Playwright |
| Performance testing | Lighthouse |
| CI/CD | GitHub Actions and Cloudflare |
| Version control | Git and GitHub |

React and additional dependencies will only be introduced when justified by actual requirements.

## 3. Repository structure

```text
portfolio/
├── src/
│   ├── components/
│   ├── content/
│   │   ├── projects/
│   │   ├── experience/
│   │   └── writing/
│   ├── styles/
│   │   ├── tokens.css
│   │   └── global.css
│   ├── lib/
│   │   └── flappy/
│   ├── pages/
│   │   └── index.astro
│   └── assets/
├── public/
├── tests/
├── docs/
├── README.md
└── AGENTS.md
```

The structure may evolve during implementation without introducing unnecessary abstraction.

## 4. Frontend architecture

The portfolio will be a single, statically generated scrolling page.

Sections:

1. Introduction
2. Projects
3. Experience
4. Writing
5. Contact
6. Flappy Bird Easter egg

Astro components will provide modularity. Centralized CSS design tokens will maintain visual consistency.

The website will support system-aware themes, manual theme switching, responsive layouts and reduced-motion preferences.

JavaScript will be introduced only where interaction requires it.

## 5. Content architecture

Content will be managed directly through Git.

Projects and experience will use structured YAML files. Technical articles will use MDX with support for mathematical equations, code, diagrams, images, videos and interactive demonstrations.

Content collections will validate supported content during builds.

Articles will expand inline without navigating away from the main page.

Draft articles will be excluded from production.

No external CMS or administrative dashboard is required.

## 6. Performance architecture

Essential content will be rendered statically and delivered through a CDN.

Performance measures include:

- Optimized local images.
- Minimal JavaScript.
- Deferred nonessential resources.
- Lazy loading of offscreen media.
- Deferred initialization of expensive interactions.
- Prevention of avoidable layout shifts.
- Independent operation of the portfolio and agent backend.

Performance targets:

- Lighthouse performance score of 98–100 under defined test conditions.
- Largest Contentful Paint below one second under favorable test conditions.
- Zero avoidable cumulative layout shift.
- No recurring infrastructure costs within supported free-tier limits.

These are engineering targets, not guaranteed outcomes.

## 7. Flappy Bird learning agent

### Purpose

The Easter egg demonstrates creative engineering through an interactive, continuously learning agent.

It is not intended to become a reinforcement learning research platform.

### Learning

The agent will use tabular Q-learning.

The initial policy will be pretrained locally. Subsequent participating visitors will contribute learning episodes to a persistent shared Q-table.

The environment will be randomized for every episode.

The agent will observe relevant game state variables and select between two actions:

- Flap.
- Do nothing.

Reward functions, state discretization and learning parameters will be determined through testing.

### Simulation

Game physics will operate independently of rendering.

A deterministic simulation with recorded random seeds will support reproducible episodes and accelerated execution.

Episode duration will be bounded to prevent excessive resource consumption.

### Participation

Each participating browsing session receives one uniquely numbered bird.

Refreshing the page must not unnecessarily create another learning episode.

Returning visitors may participate again in subsequent sessions.

### Visualization

The game will use a classic pixel-art aesthetic with theme-aware backgrounds.

The current bird will display a dotted trajectory.

The best bird will appear as a translucent ghost without a trajectory.

The game will display the current score and the top three eligible all-time scores.

### Controls

- Fast-forward.
- End run.
- Replay.

Fast-forward must preserve simulation behavior.

Replay must reproduce the recorded episode without performing additional learning.

Manually ended episodes should preserve valid recorded experience.

### Persistence

Cloudflare D1 will store:

- Shared Q-table.
- Policy versions.
- Unique bird identifiers.
- Episode seeds.
- Scores.
- Recorded actions and trajectories.
- Episode completion status.

Leaderboard entries must be validated.

Concurrent learning updates must not silently overwrite existing contributions.

No user accounts or unnecessary personal information will be collected.

### Execution strategy

Server-side training using Cloudflare Workers will be benchmarked first.

If free-tier CPU limitations prevent practical execution, consent-based browser training using a Web Worker may be considered.

Training must not compromise portfolio responsiveness or consume visitor resources without appropriate consent.

### Open implementation details

- Training execution location.
- Concurrent learning update strategy.
- Ghost behavior across randomized environments.
- Leaderboard eligibility for manually ended episodes.
- Episode duration limits.
- Learning hyperparameters.
- Free-tier resource consumption.
- Sprite asset licensing.

These decisions will be resolved through implementation and testing.

## 8. Hosting and deployment

Cloudflare Pages will host the static portfolio.

Cloudflare Workers and D1 will support the agent backend, subject to verified free-tier feasibility.

The original portfolio on the main branch will remain unaffected during development.

The portfolio-v2 branch will serve as the development branch.

Preview deployments will be used for testing before production approval.

Secrets must never be committed to the repository.

No paid infrastructure may be introduced without explicit approval.

## 9. Testing strategy

Vitest will cover:

- Game physics.
- Q-learning updates.
- Reward calculations.
- Collision detection.
- Scoring.
- Replay determinism.

Playwright will cover:

- Navigation.
- Responsive layouts.
- Theme switching.
- Article expansion.
- Game controls.
- Backend failure handling.

Lighthouse will evaluate performance and accessibility.

Manual inspection will verify visual quality across desktop and mobile devices.

Automated checks will run before production deployment.

## 10. Development workflow

Every implementation milestone will follow:

Build → Run → Visually inspect → Test → Refine → Commit → Next step.

Changes will be incremental, independently testable and documented.

Architecture decisions may be revised when implementation evidence justifies a simpler or more effective solution.
