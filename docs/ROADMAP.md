# Portfolio V2 — Roadmap

Implement milestones sequentially on portfolio-v2. Each milestone must produce an independently testable result.

| Milestone | Scope | Completion criteria |
|---|---|---|
| 1. Project initialization | Astro, TypeScript, repository structure and development environment | Local development server and production build work. |
| 2. Design foundation | Typography, spacing, colors, themes and responsive layout | Design tokens and responsive foundation render correctly in both themes. |
| 3. Navigation and introduction | Sticky navigation, personal introduction and portrait | Navigation and introduction work across desktop and mobile. |
| 4. Project gallery | Content collections, thumbnails and repository links | Validated project content renders with authentic assets and working links. |
| 5. Experience and contact | Professional experience, education, CV and social links | Verified content and contact links render correctly. |
| 6. Technical writing | MDX, inline expansion, equations and rich media | Articles expand and collapse inline; supported content renders and drafts are excluded. |
| 7. Flappy Bird simulation | Pixel-art rendering, physics, obstacles and controls | Deterministic simulation, randomized environments and game controls pass relevant checks. |
| 8. Learning agent | Q-learning, local pretraining, persistence, ghost and leaderboard | Shared learning, replay and validated scores work within verified resource limits; backend failures do not break the portfolio. |
| 9. Quality assurance | Performance, accessibility, responsive testing and refinement | Relevant automated checks and manual visual inspection completed; limitations documented. |
| 10. Production deployment | Cloudflare configuration, final inspection and launch | Preview verified and production deployment explicitly approved. |

## Workflow

Build → Run → Inspect → Test → Refine → Approve → Commit.

Follow AGENTS.md and the approved design and architecture documents. Update docs/PROGRESS.md after each milestone. Do not proceed automatically to the next milestone without approval.

The core portfolio must remain independent of the learning agent. Resolve open agent implementation decisions through testing, and do not introduce paid infrastructure without approval.
