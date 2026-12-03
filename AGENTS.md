# AGENTS.md

## 1. Project context

Before making changes, read:

- `README.md` — Project vision and principles.
- `docs/DESIGN.md` — Approved design requirements.
- `docs/ARCHITECTURE.md` — Technical architecture.
- `docs/ROADMAP.md` — Implementation milestones.
- `docs/PROGRESS.md` — Current development status.

These documents are the project's source of truth.

## 2. Core rules

- Implement only the approved scope.
- Prefer simplicity over unnecessary abstraction.
- Do not introduce dependencies without justification.
- Do not change approved design or architecture without permission.
- Never fabricate personal information, experience, projects, achievements or performance metrics.
- Never introduce paid services without explicit approval.
- Never expose secrets or credentials.
- Preserve existing working functionality.
- Do not silently ignore errors.

## 3. Development workflow

Follow this sequence for every implementation milestone:

1. Understand the approved task.
2. Inspect existing files and dependencies.
3. Implement the smallest complete solution.
4. Build and run locally.
5. Visually inspect affected interfaces.
6. Execute relevant tests.
7. Fix identified issues.
8. Present results and limitations.
9. Obtain approval.
10. Commit changes.
11. Update development progress.

Do not skip validation or automatically proceed to the next milestone.

## 4. Code quality

- Write readable, maintainable TypeScript.
- Use descriptive names.
- Keep components focused.
- Avoid duplicated logic.
- Prefer native browser capabilities.
- Remove unused code and imports.
- Document non-obvious engineering decisions.
- Avoid premature optimization and abstraction.

## 5. Design compliance

- Follow the approved design system.
- Maintain visual consistency across components.
- Support desktop and mobile layouts.
- Support light and dark themes.
- Respect accessibility and reduced-motion preferences.
- Avoid unnecessary animations and visual clutter.
- Verify visual changes through actual browser rendering.

## 6. Performance

- Preserve static-first architecture.
- Minimize client-side JavaScript.
- Defer expensive operations.
- Optimize images and other assets.
- Prevent avoidable layout shifts.
- Keep the portfolio independent of the learning agent backend.
- Measure performance rather than assuming improvements.

## 7. Testing

Run relevant build, type, unit and browser checks.

Never claim that a test passed unless it was executed successfully.

If a test cannot be executed, explain why.

Do not conceal failures by weakening tests or suppressing errors.

## 8. Git discipline

- Work on `portfolio-v2` unless explicitly instructed otherwise.
- Protect the original `main` branch.
- Keep commits small and focused.
- Use descriptive commit messages.
- Obtain approval before committing.
- Never force-push, merge or deploy to production without authorization.
- Never overwrite unrelated user changes.

## 9. Communication

After each implementation milestone, report:

- What changed.
- Which files changed.
- Tests executed and their results.
- Known issues and limitations.
- Decisions requiring approval.
- The proposed next step.

Be concise, factual and transparent.

## 10. Decision-making

Resolve minor implementation details using the simplest reliable approach consistent with approved requirements.

Ask before making consequential changes to scope, design, architecture, dependencies, infrastructure or cost.

When uncertain, inspect and test rather than speculate.

The goal is a polished, working portfolio—not an unnecessarily complicated codebase.
