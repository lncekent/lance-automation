# Lance Automation | Agent instructions

## Mission and current phase
Build **The Executable Portfolio**, Lance’s interactive AI automation portfolio. M2 is accepted. M3 covers inspection and shareable routes. Keep live contact in M5. Work only within the phase Lance authorizes.

## Read before editing
- Follow `docs/COLLABORATION.md`. Read the issue, confirm scope and work on a dedicated branch. Maintain GitHub issues, milestones, PRs and docs. Close work only after verification and Lance's final approval.
- `docs/PROJECT_BRIEF.md`: product scope, visitor journeys, content and approved decisions.
- `docs/DESIGN_SYSTEM.md`: Figma frame links, colors, typography and visual rules.
- `docs/INTERACTION_SPEC.md`: camera, execution signals, cursor repulsion, history and accessibility.
- `docs/ARCHITECTURE.md`: technical boundaries, setup, dependencies and references.
- `docs/ROADMAP.md`: current milestone and acceptance criteria.
- `docs/DECISIONS.md`: decision log and handoff record.
- Read `docs/DEVELOPER_HANDOFF.md` before work and update it at the end of every approved development milestone with changes, commands, results, blockers, approvals and next steps.

## Working rules
- Treat Figma V.01 as the visual reference and these docs as the behavior reference. If there is a material conflict, explain it and ask before changing the approved design or architecture.
- Inspect the existing code and package versions first. Use official library docs for APIs. Reuse React Flow, GSAP and existing components; avoid redundant packages and infrastructure.
- Plan small changes, implement only the requested milestone, and keep code typed, modular and accessible. Never redesign unrelated sections.
- Prioritize feature completeness. Fix blockers and failed criteria now. Log optional UX and refactoring work in GitHub for enhancement and stabilization before production QA.
- Use Tailwind first for new UI. Keep CSS Modules for spatial behavior, animations and React Flow overrides. Leave unrelated working components intact.
- Use Inter, neutral black, restrained Digital Blue and meaningful motion. No space theme, generic AI gradients, or identical cards for every node.
- Never invent personal statistics, credentials, testimonials, results or real project data. Clearly mark demo content and placeholders.
- Keep published record IDs stable. Check direct URLs, refresh, browser Back, camera and focus restoration when changing navigation or inspection.
- Keep real secrets server-side, never commit them, and never expose n8n credentials or webhook secrets in client code. No live contact submission until approved and tested.
- Run available lint, type checks and build after changes; report actual results and anything not tested. Do not claim a visual test was performed unless it was.
- Follow the [visual evidence policy](docs/COLLABORATION.md#visual-evidence). Keep temporary screenshots, recordings and generated QA artifacts in ignored `.qa/`. For significant UI work, share only representative evidence, usually one desktop and one mobile capture. Preserve useful milestone references in `docs/screenshots/` and verify reviewer access through GitHub or an approved alternative. For nonvisual changes, use code review, test results and the handoff.
- Keep this file concise. Record material decisions in `docs/DECISIONS.md` and update the milestone in `docs/ROADMAP.md` after work. Do not silently change approved requirements.
- If the Figma integration is unavailable, report that and use the written specification; do not pretend to have inspected the design.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
