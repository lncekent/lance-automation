# Spatial interaction and motion specification

## Main flow
Trigger -> signal propagation -> camera reveal -> Meet Lance -> Switch -> chosen node. Opening happens in the same canvas environment. No artificial loading screen. Provide skip intro and keyboard activation. Proposed intro duration around 2.2s: immediate response, pulse (0.2s), connection/headline change (0.5s), camera travel (0.8s onward), destination reveal (1.4-2.2s). Treat timings as tuning targets, not rigid requirements.

While awaiting input, a fine ripple expands around Execute workflow about every 2.8 seconds. Keep the button and label still. Brighten the action slightly on hover. Stop the ripple on activation and omit it for reduced motion. Fade the outgoing activation over the start of React Flow travel, keeping the shared grid in place. Skip and Continue bypass travel.

## Navigation and camera
- Overview: fit all primary nodes to view and show names/relationships.
- Focus: frame selected content at a readable scale; let surrounding connections suggest spatial continuity. Vary framing by content rather than use one fixed zoom for every section.
- Inspect: detailed case study, article or credential opens a readable panel, with return to prior canvas position.
- Guided execution, free pan/zoom and quick navigation coexist. Include minimap, fit-to-view, Home, Back, direct Contact and a clear path to all five main nodes. Do not require every node to be visited.
- Follow the Signal: on selection, illuminate only the relevant path, animate a small signal along it, move camera toward destination and reveal content. Target ordinary transitions around 400-800ms; avoid long detours for direct navigation. Cancel/replace pending transitions on new input; never trap visitors in a running animation.
- Keep untraversed connections neutral gray (#333333). A completed traversal leaves a subdued dashed Digital Blue (#2563EB) path. Overlay only the executing connection with a solid Signal Blue (#60A5FA) line and a moving pulse. Remove the overlay on arrival or interruption to reveal the correct history.
- Record the actual connection between consecutive completed stops in either direction. Visiting endpoints separately, jumping across the graph, fitting Overview or restoring Back does not imply a traversal. Keep completed checkmarks and accessible visited names. Never credit an abandoned destination.
- Resize during travel finishes the pending trip once at its new framing. Synchronize the camera, heading focus, history and Back destination. A manual takeover or replacement cancels the old signal and focus request. Later resize cannot revive it.
- Visual history: track visited nodes and traversed edges in session state; use checkmarks and subdued highlights. Optional local persistence across reloads is a later choice; avoid tracking personal information. No locked content, gamification or mandatory completion.
- Semantic zoom is a proposed enhancement: show icon/name at a distance, preview as approaching, readable details when focused. Use stable size/layout and thresholds to avoid jitter. Implement only after baseline camera behavior is reliable.

## Cursor repulsion (approved addition)
Use 1 px radius dots in #383838 on #0A0A0A at the original 24 px spacing. Ease dots within 120 CSS pixels of the mouse outward by up to 30 pixels. Hold displacement while the pointer remains still. Ease back as it moves away, leaves or loses window focus. Stop requesting frames once settled in either position. Keep Canvas 2D behind the controls, transparent to input and bounded across resize and pixel density changes. Clear the overlay when hidden. Touch and reduced motion use the static grid.

## Accessibility and mobile
Respect prefers-reduced-motion, replace cinematic transitions with immediate/short transitions, provide semantic buttons and meaningful names, visible keyboard focus, keyboard navigation and readable text independent of canvas scale. Do not rely on color alone. On mobile, use a guided vertical/touch-friendly workflow with readable panels, not a tiny desktop graph. Direct links and conventional reading/navigation alternatives must be available in production. Screen reader users must reach all content.

## Figma limitations
V.01 is a click-through design reference, not an actual continuously pannable web canvas. Smart Animate is an approximation. The real camera, history, dot grid, semantic zoom and n8n functionality must be implemented and tested in code.
