# Lance Automation | The Executable Portfolio

Lance Automation is Lance’s AI automation portfolio. The planned experience turns portfolio navigation into a workflow. Visitors start with a trigger, meet Lance, then follow a branch to projects, background, posts, achievements or contact. They can also jump directly to a section.

**Current preview · M3 inspection and shareable routes**

Choose **Execute workflow** to meet Lance or **Skip intro** to arrive immediately. Select **Curiosity detected** to explore About Me, Projects, Blogs, Achievements or Contact. **Quick access** and **Fit view** show all eight nodes. **Home** returns to Meet Lance and **Back** restores the previous view.

A subtle outline pulses around the idle Trigger. A bright blue pulse follows the executing connection. Solid Digital Blue lines show the current route. Other connections stay gray. Checkmarks remember visited nodes until reload, even after you change branches. Overview preserves the route. Choose another destination, pan or zoom to interrupt travel. Reduced motion skips the animated sequence. Nearby dots stay displaced under a stationary mouse and ease back on exit. Touch and reduced motion keep the grid static.

Open `/projects` or `/projects/email-assistant` directly to skip the intro. Copy the address bar URL to share a section or record. Within the workspace, press Escape, use the collection return button or use browser Back to return to the link that opened a case study. Direct visitors can return to the collection without leaving the site.

Use Tab and Shift+Tab to move between controls, Enter for links and Enter or Space for buttons. On smaller screens, scroll the reading panel for more content. Home returns to the start of Meet Lance. Quick access provides a keyboard alternative to exploring the minimap.

The portrait and unpublished counts are placeholders. Projects shows three labeled demo concepts. Other collections have empty states until Lance supplies approved records. **Contact** validates a preview locally and sends nothing.

[Desktop Trigger](docs/screenshots/m1c/trigger-1440x900.png) · [Mobile route and history](docs/screenshots/m1c/history-390x844.png) · [Roadmap](docs/ROADMAP.md) · [React Flow MIT notice](public/react-flow-LICENSE.txt)

## Run locally

Install Git, Node.js and npm. The verified Windows setup used Node.js 26.13.1 and npm 11.20.0. The preview requires no environment variables, credentials or backend services.

From a fresh checkout of this revision, run the following in the repository root using PowerShell.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open the URL printed by Next.js, usually [http://localhost:3000](http://localhost:3000). Press Ctrl+C to stop the server.

## Verify the build

Run these checks from the same directory after starting the development server once so Next.js has generated its route types.

```powershell
npm.cmd run lint
.\node_modules\.bin\tsc.cmd --noEmit --incremental false
npm.cmd run build
```

After a successful build, use `npm.cmd run start` to preview the production build locally.

## Approved technology stack

| Technology | Role |
|---|---|
| Next.js App Router, React and strict TypeScript | The root-level `app/` directory contains the page, layout and metadata. |
| Tailwind CSS and CSS Modules | Shared theme tokens and responsive layouts. Inter is bundled locally through `next/font/local`. |
| React Flow (`@xyflow/react`) | Owns the read-only graph, camera, pan, zoom and minimap. |
| GSAP and `@gsap/react` | Sequence the trigger pulse, connection signal and content reveals. |
| Canvas 2D | Draws displaced dots over a static SVG grid. |
| n8n | Planned for server-side contact automation in a later milestone. |

## Project documentation

- [Project brief](docs/PROJECT_BRIEF.md) covers the audience, visitor journeys and content.
- [Design system](docs/DESIGN_SYSTEM.md) links the approved Figma V.01 frames and defines typography and colors.
- [Interaction specification](docs/INTERACTION_SPEC.md) describes navigation, motion and accessibility.
- [Architecture](docs/ARCHITECTURE.md) explains the repository layout, setup and technical boundaries.
- [Roadmap](docs/ROADMAP.md) maps milestones to GitHub issues and acceptance criteria.
- [Decision log](docs/DECISIONS.md) records approved choices and deferred work.
- [Collaboration protocol](docs/COLLABORATION.md) explains branches, pull requests and approvals.
- [Developer handoff](docs/DEVELOPER_HANDOFF.md) records verification results, known limitations and next steps.
