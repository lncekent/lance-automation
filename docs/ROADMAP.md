# Roadmap and acceptance criteria

## GitHub milestone index

Use [GitHub Issues](https://github.com/lncekent/lance-automation/issues) for live task status. The ranges below identify the original issues. The local checklists record engineering checks and do not establish final acceptance.

| Milestone | Scope | Issues |
|---|---|---|
| [M0](https://github.com/lncekent/lance-automation/milestone/1) | Local foundation and repository baseline | #1–2 |
| [M1](https://github.com/lncekent/lance-automation/milestone/2) | Integrated five-node journey across M1A–M1D | #6 |
| [M1A](https://github.com/lncekent/lance-automation/milestone/3) | Visual foundation and static Trigger | #3–5 |
| [M1B](https://github.com/lncekent/lance-automation/milestone/4) | Read-only workspace, camera, Meet Lance and sample branches | #7–10 |
| [M1C](https://github.com/lncekent/lance-automation/milestone/5) | Execution signals, motion, history and cursor response | #11–13 |
| [M1D](https://github.com/lncekent/lance-automation/milestone/6) | Prototype accessibility and regression checks | #14–15 |
| [M2](https://github.com/lncekent/lance-automation/milestone/7) | Content, all five destinations and navigation | #16–22 |
| [M3](https://github.com/lncekent/lance-automation/milestone/8) | Detail views, shareable routes and return navigation | #23–26 |
| [M4](https://github.com/lncekent/lance-automation/milestone/9) | Full responsive and accessibility coverage | #27–29 |

## Milestone 0. Local foundation
The authorized verification and documentation work is complete as of 2026-12-17. See the [developer handoff](DEVELOPER_HANDOFF.md) for commands, results and the Google Fonts network requirement.

- [x] Confirm the existing root-level App Router starter and all 14 direct dependencies against the lockfile.
- [x] Inspect scripts and run the starter locally in development and production. Verify the home page and SVG responses.
- [x] Pass ESLint, standalone TypeScript checking and the production build with font access.
- [x] Review existing Git changes, preserve user files and document the actual architecture and handoff process.
- [x] Read the project context and confirm Figma access to Trigger, Meet Lance and Workspace Overview during the engineering review.
- [x] Commit and push the authorized baseline on the feature branch for [PR #30](https://github.com/lncekent/lance-automation/pull/30). The PR has merged into `main`.

## Milestone 1. Spatial proof of concept
**Milestone 1A · Visual foundation** was authorized and implemented on 2026-12-17. See the [developer handoff](DEVELOPER_HANDOFF.md) for browser checks and limitations.

- [x] Apply Inter and Figma V.01 theme tokens on the near-black canvas.
- [x] Render the static grid and responsive desktop and mobile Trigger layouts.
- [x] Check focus, accessible control names, contrast, reduced motion and short landscape sizing.

**Milestone 1B · Spatial engine** passed independent QA and received Lance’s final approval. [PR #31](https://github.com/lncekent/lance-automation/pull/31) merged into `main` at `221867f`.

- [x] #7 Render five connected read-only nodes in one React Flow workspace. Support pan and zoom.
- [x] #8 Enter Meet Lance by click, Enter or Space. Provide immediate Skip and keyboard access to Switch and Projects.
- [x] #9 Open and revisit the sample About Me and Projects branches and return to Switch.
- [x] #10 Fit the overview, show a desktop minimap, and provide Quick access, Home, Back and zoom controls.
- [x] Run lint, type checking, production build and targeted Chrome checks. See [M1B evidence](DEVELOPER_HANDOFF.md).

**Milestone 1C · Execution and motion** passed independent QA and received Lance’s approval at `75c29d7`. [PR #32](https://github.com/lncekent/lance-automation/pull/32) merged at `7b97929`. [M1C and Issues #11–13](https://github.com/lncekent/lance-automation/milestone/5) are closed.

- [x] #11 Pulse a single outline around the idle Trigger, retain the click sequence and hide the React Flow credit through its API. Preserve the MIT notice. Use solid gray connections, a Digital Blue route and a Signal Blue execution pulse.
- [x] #12 Derive the current route from the graph. Preserve it in Overview and on interruption. Keep cumulative visit checkmarks separate. Verify Back, Home, direct jumps, branch switching and resize.
- [x] #13 Hold displacement under a stationary mouse. Stop drawing when settled, ease back on exit and retain static touch and reduced-motion fallbacks.

**Milestone 1D · Accessibility and validation** is authorized for implementation and independent review. [M1D](https://github.com/lncekent/lance-automation/milestone/6) and [integrated M1](https://github.com/lncekent/lance-automation/milestone/2) remain open until QA and PM acceptance.

- [x] #14 Check keyboard and touch access to both branches, heading focus, names, contrast, compact layouts and reduced motion.
- [x] #15 Exercise the read-only graph, free exploration, minimap, resize, interruptions, history and pointer behavior. Record reproduction steps and results in the [handoff](DEVELOPER_HANDOFF.md).
- [x] #6 Demonstrate Trigger, Meet Lance, Switch, About Me and Projects in one workspace with Home and Overview. Engineering evidence is ready for review.
- [ ] Obtain independent QA and Lance’s approval for M1D and #6 before closing M1. M2 requires separate authorization.

## Later milestones
2. All approved nodes and content model; 3. project/blog/credential inspection and shareable routes; 4. complete responsive and accessibility work; 5. secure n8n contact integration; 6. QA, deployment and documentation. Optional later: light mode, live automation lab, command palette, semantic zoom enhancement. Do not mark milestones complete without evidence.

## Review and approval
Lance accepted M0 and M1A from [PR #30](https://github.com/lncekent/lance-automation/pull/30) and M1B from [PR #31](https://github.com/lncekent/lance-automation/pull/31). Issues #1–5 and #7–10 and the three corresponding milestones are closed. Integrated [M1](https://github.com/lncekent/lance-automation/milestone/2) and [#6](https://github.com/lncekent/lance-automation/issues/6) remain open under the [collaboration protocol](COLLABORATION.md).

At the end of each approved development milestone, update the [developer handoff](DEVELOPER_HANDOFF.md) with evidence for review. Stop at the authorized milestone boundary. Commits, pushes, merges and destructive Git operations require explicit authorization.
