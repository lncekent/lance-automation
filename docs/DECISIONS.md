# Decisions and handoff log

## Baseline
- Approved: separate Lance Automation brand portfolio, living workflow metaphor, spatial digital workspace (not outer space), centered trigger, Meet Lance, condition-based branching, five primary content nodes, multiple navigation methods, signal-guided camera, visited-node memory, initial dark-only theme, Inter, near-black canvas and blue accent, Figma V.01 foundation, cursor-repelling dot grid, library-assisted Next.js/TypeScript/Tailwind/React Flow/GSAP stack.
- Figma V.01 contains 15 design frames; navigation is an approximation. Owner approved the visual foundation; do not infer real content or production behavior from mockup placeholders.
- Proposed: services supporting node, semantic zoom implementation, exact motion timings, contact API + n8n flow, deployment to Vercel, content storage via typed local files. These are implementation starting points, not final infrastructure decisions.
- Deferred: light theme toggle, live automation lab, optional command palette, backend/hosting decisions, actual project and profile assets.
- See the [developer handoff](DEVELOPER_HANDOFF.md) for the latest verified state and approval requests.

## Decision log
| Date | Decision or change | Reason | Status | Evidence |
|---|---|---|---|---|
| 2026-12-17 | Keep root-level `app/`, the root `@/*` alias and installed stack. | The starter already supports the approved architecture. | Approved | Engineering review decision, `tsconfig.json`, dependency checks |
| 2026-12-17 | React Flow alone owns the camera. GSAP sequences signals and reveals. Canvas 2D draws the grid. React state tracks navigation and session history. | Prevent competing viewport updates and avoid additional infrastructure. | Approved for future work | Engineering review decision |
| 2026-12-17 | Defer advanced semantic zoom, n8n and additional infrastructure. | Validate the foundation and spatial behavior first. | Approved | Milestone 0 authorization |
| 2026-12-17 | Verify the existing starter without changing application code or dependencies. | The initial build failure was limited to restricted Google Fonts access. | Implemented | [Development and production checks](DEVELOPER_HANDOFF.md) |
| 2026-12-17 | Maintain a shared developer handoff after each approved development milestone. | Give strategy, QA and project management a common verification record. | Implemented | `AGENTS.md` and [Milestone 0 handoff](DEVELOPER_HANDOFF.md) |
| 2026-12-17 | Implement only the static Trigger and V.01 visual foundation. | Keep navigation, signals and cursor motion within their approved milestones. | Implemented | Milestone 1A authorization and Figma frames 01, 13 and 15 |
| 2026-12-17 | Bundle [Inter Variable](https://rsms.me/inter/) with its license and load it through `next/font/local`. | Preserve Next.js font optimization and avoid the Milestone 0 Google Fonts build failure. | Implemented | Restricted production build and Chrome font check |
| 2026-12-17 | Use the secondary token for the desktop footer tagline. | The decorative token yields only 4.10:1 on the canvas. Secondary yields 7.72:1. | Implemented | V.01 text contrast review |
| 2026-12-17 | Adopt GitHub issues, dedicated branches, linked PRs, QA review and explicit Project Manager approval. Keep `feature/m1a-visual-foundation` for the existing work. | Preserve Milestone 1A and make scope, evidence and decisions traceable. | Approved workflow, prepared locally | [Collaboration protocol](COLLABORATION.md) and [developer handoff](DEVELOPER_HANDOFF.md) |
| 2026-12-17 | Codex maintains the GitHub backlog, PRs and docs. ChatGPT reviews independently. Lance gives final approval. | Keep issue tracking simple and distinguish local verification from accepted work. | Implemented for M0–M4 tracking | [Milestones](https://github.com/lncekent/lance-automation/milestones) and [issues](https://github.com/lncekent/lance-automation/issues) |
| 2026-12-17 | Submit M0 and M1A in one PR with distinct dependency, UI and documentation commits. | The setup and handoff describe the same working tree. The local Inter implementation resolves the starter build's external font dependency. | Submitted for independent QA | [PR #30](https://github.com/lncekent/lance-automation/pull/30) |
| 2026-12-17 | Start M1B from merged [PR #30](https://github.com/lncekent/lance-automation/pull/30) on a dedicated branch. | Isolate Issues #7–10 from later work. | M1B authorized | Project Manager direction and `origin/main` at `44be069` |
| 2026-12-17 | Keep a single React Flow graph, fixed center anchors within each layout and an in-memory Back stack. Reframe on resize. | Preserve the visitor’s camera while supporting a vertical phone layout and readable focused views. | Implemented locally, pending review | [M1B handoff](DEVELOPER_HANDOFF.md) |
| 2026-12-17 | Use immediate Skip and reduced-motion navigation. Keep the desktop minimap clear of content and retain Quick access and Fit view on small screens. | Allow guided navigation and free exploration with the five approved nodes. | Pending review | [M1B captures](screenshots/m1b/) |
| 2026-12-17 | Keep temporary QA artifacts in ignored `.qa/` and select representative evidence for independent review. | Keep milestone references accessible and avoid committing routine captures. | Approved by Lance | [Visual evidence policy](COLLABORATION.md#visual-evidence) |

| 2026-12-17 | Accept M0, M1A and M1B and authorize M1C development and submission. | Independent QA approved PR #31 and Lance confirmed final acceptance of all three phases. | Accepted and reconciled. Integrated M1 stays open. | [PR #30](https://github.com/lncekent/lance-automation/pull/30), [PR #31](https://github.com/lncekent/lance-automation/pull/31) and PM direction |

Append material decisions here. Record commands, outcomes, concerns and next actions in the shared handoff. M1C merge and M1D require explicit approval.
