# Technical architecture

## Approved stack
Next.js App Router, TypeScript, Tailwind CSS, React Flow (`@xyflow/react`), GSAP (including React integration `@gsap/react` when useful), n8n for real automation, GitHub for version control. VS Code + Codex is the intended implementation workflow. Vercel is the candidate deployment target, not yet a provisioned service.

## Local setup (PowerShell)
Install Node.js with npm and Git. The verified Windows environment used Node.js 26.13.1, npm 11.20.0 and Git 2.56.1. The workspace requires no credentials or running backend.

Work from the existing `automation-portfolio` repository root. On a fresh checkout, restore dependencies from the lockfile with `npm.cmd ci` before running the checks below. An existing installation can be checked in place.

```powershell
node --version
npm.cmd --version
git --version
npm.cmd ls --depth=0
npm.cmd run dev
```
Check the URL printed by Next.js (normally http://localhost:3000), then stop the server with Ctrl+C. Run these checks from the same directory. Next.js generates route types during development or a build. Inter is bundled through `next/font/local`, so the build no longer fetches Google Fonts.

```powershell
npm.cmd run lint
.\node_modules\.bin\tsc.cmd --noEmit --incremental false
npm.cmd run build
```

## Repository layout at Milestone 3
```text
app/
  layout.tsx                # root layout, local Inter and metadata
  fonts/                    # Inter variable font and SIL Open Font License
  page.tsx                  # Trigger entry
  [...path]/page.tsx        # public sections, detail pages and metadata
  not-found.tsx             # recovery links for unavailable pages
  page.module.css           # responsive Trigger layout
  globals.css               # Tailwind theme tokens and keyboard focus
  favicon.ico
components/workspace/       # React Flow, interruptible navigation, history and minimap
components/motion/          # custom signal edge, GSAP timeline and Canvas 2D grid
components/nodes/           # Trigger, Meet, Switch, sections, inspection and local Contact preview
lib/content/portfolio.ts    # typed, approved public records and derived metrics
lib/workspace/destinations.ts # section names and copy shared by server and client
lib/workspace/routes.ts     # public path resolution and metadata
lib/workspace/graph.ts      # typed topology, responsive anchors and framing
public/trigger/             # desktop and mobile grids, unused original ring assets
public/react-flow-LICENSE.txt  # MIT notice served alongside the app
docs/                       # requirements, decisions, roadmap and handoff
AGENTS.md                   # repository-wide agent guidance
next.config.ts              # Turbopack CSS loader and Next.js settings
tsconfig.json               # strict TypeScript, @/* resolves from the root
eslint.config.mjs           # Next.js Core Web Vitals and TypeScript rules
package.json                # dev, build, start and lint scripts
package-lock.json           # npm dependency versions
```
Keep the root-level `app/` layout. The local installation and generated outputs in `node_modules/`, `.next/` and `next-env.d.ts` are ignored. See [Developer handoff](DEVELOPER_HANDOFF.md) for verified versions and results.

## Spatial engine
One React Flow instance stays mounted behind the opening Trigger. It is inert until entry. Trigger, Meet and Switch plus five destinations share seven read-only connections. Section metadata supplies the Switch choices, graph edges and Overview cards. IDs stay stable across layouts. Phones follow a vertical graph and short landscape overviews tighten row spacing. Far connections run through gaps between panels. The execution pulse follows the same SVG path. Focused panels scroll independently when their content overflows.

React Flow computes the camera with `getViewportForBounds` and applies it with `setViewport`. Skip and reduced motion move immediately. Back restores the saved pan and zoom at the same size, or reframes the destination after a resize. The desktop minimap yields to Quick access and Fit view on small screens.

The React Flow application is named “Portfolio workflow”. On completion, `useJourney` resets only the destination panel’s scroll position before focusing its heading with `preventScroll`. At the Overview fit, `--fit-unit` converts a screen pixel to graph units for focus outlines and compact text. Manual zoom remains under React Flow control.

## Shareable routes and inspection

`/` opens the Trigger. The App Router also serves `/meet`, `/switch`, `/overview`, `/about`, `/projects`, `/blogs`, `/achievements` and `/contact`. Case studies, full articles and credentials use the collection path plus a stable public ID. Short updates stay inline. Keep IDs unique within a collection, URL-safe and independent of titles or array order.

`generateStaticParams` enumerates known routes. Server metadata, collection links and client navigation use the same route definitions. Unknown or unpublished records use `notFound()` and collection recovery links. Next.js can return HTTP 200 for an already streamed missing page with a noindex directive.

Within a mounted workspace, `useJourney` uses the Next.js native History API integration. Completed navigation publishes a URL and updates the title and description. Browser entries store an index. In-memory snapshots keep the selected view, viewport, size and originating record link and scroll offset. Opening a link during camera travel establishes that collection as the return destination. Other abandoned moves create no entry.

The inspection panel occupies the canvas row while the mounted React Flow canvas stays hidden and inert. Back and Forward use the same snapshots as the workspace controls. A fresh load resolves its URL independently and clears local exploration history. Direct inspection has a return path to its collection even without a previous entry.

## Execution and motion

`Trigger` scopes the activation sequence with `useGSAP`. Continue and Skip bypass it. `useJourney` pairs a React Flow camera request with a GSAP reveal. The custom edge reads its own signal progress and opacity from the persistent canvas so React Flow can replace an SVG path while measuring nodes. Direct jumps do not imply traversing intermediate nodes.

The Trigger’s idle pulse uses a CSS pseudo-element while the intro is interactive and motion is enabled. During the first 160 ms of React Flow travel, the inert Trigger fades over the shared grid. Only a completed navigation can record a visit, change the route endpoint or move heading focus. Resize replaces the camera request and finishes the pending trip at the new bounds. A manual interruption clears that pending target and reverts the timeline. A replacement starts from the last completed stop.

`useJourney` stores the last completed destination separately from the set of visited nodes. Overview leaves this endpoint unchanged. `routeTo` follows each node’s single incoming edge back to Trigger, independent of layout. The resulting edge IDs select the solid Digital Blue route. GSAP temporarily overlays the executing edge in Signal Blue. Direct jumps may highlight unvisited intermediate nodes’ connections. Only actual visits receive checkmarks and accessible visited names.

React Flow hides its visible attribution through [ProOptions](https://reactflow.dev/api-reference/types/pro-options). The identical MIT notice shipped by `@xyflow/react` and `@xyflow/system` is available at [public/react-flow-LICENSE.txt](../public/react-flow-LICENSE.txt). Check it when upgrading either package.

The SVG supplies the resting grid. Canvas 2D tracks the last mouse position and eases offsets within a 120 CSS pixel radius. It retains up to 256 dots with a six-million-pixel backing buffer. Drawing stops at the displaced target or at rest and clears on visibility changes. Touch and reduced motion retain the SVG.

## Content and styling
Keep content separate from the graph. Publish only owner-approved records with stable IDs in `lib/content/portfolio.ts`. The three V.01 concepts are demos. Meet derives project totals excluding demos, counts languages from the profile and counts certifications by category. Missing records produce a dash with an accessible explanation. Omit unapproved evidence links and contact channels.

Use Tailwind utilities and the existing theme for new presentation. Container queries respond to the panel width inside the canvas. Retain CSS Modules for spatial behavior, animations, React Flow overrides and existing working components. Address functional blockers and failed criteria immediately. Track discretionary changes in the [stabilization backlog](https://github.com/lncekent/lance-automation/milestone/10) before production QA.

Contact is a local simulation. Unnamed inputs stay in the form, submission is prevented and only errors and preview state enter React state. Leaving the node discards the fields. No submission endpoint, storage or public contact address is configured.

## Approved boundaries

- React Flow exclusively controls the viewport and camera, including pan, zoom, fit and focus. Use its nodes, edges, minimap and controls. Import its CSS, size its parent explicitly and disable visitor edits and connection creation.
- GSAP sequences execution signals and content reveals. Keep viewport transforms under React Flow's control.
- Canvas 2D draws the non-interactive dot grid. Use a static fallback for touch and reduced motion.
- Local React state tracks navigation, visited nodes and the current route endpoint for the session. No additional state library is needed.
- Keep browser APIs and interaction inside client components. Preserve server-compatible content, accessible routes and metadata. Plan for readable mobile layouts, keyboard access, visible focus and reduced motion from the first UI milestone.
- Defer advanced semantic zoom and n8n. No new database, auth, CMS, 3D or paid infrastructure for the initial release.

## Contact automation (later)
Proposed production flow: custom accessible form -> Next.js server endpoint -> validation/rate limiting/spam protection -> authenticated server-to-server request to n8n webhook -> store inquiry and notify Lance -> confirmed response. Google Sheets/email are candidates, not finalized. Return accurate failure or success, avoid duplicate processing, keep credentials in server-side environment variables and never expose secret webhook tokens. Do not transmit live messages during UI prototyping. Public n8n hosting/connectivity and production security need review; local Docker alone is insufficient for external visitors.

## Official references
- Next.js setup: https://nextjs.org/docs/app/getting-started/installation
- React Flow: https://reactflow.dev/learn
- GSAP: https://gsap.com/docs/v3/Installation/
- n8n Webhook: https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/
- n8n response: https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.respondtowebhook/
- Figma MCP: https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/
- Codex repository guidance: https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex
