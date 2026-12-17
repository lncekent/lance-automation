# Spatial interaction and motion specification

## Main flow
Trigger -> signal propagation -> camera reveal -> Meet Lance -> Switch -> chosen node. Opening happens in the same canvas environment. No artificial loading screen. Provide skip intro and keyboard activation. Proposed intro duration around 2.2s: immediate response, pulse (0.2s), connection/headline change (0.5s), camera travel (0.8s onward), destination reveal (1.4-2.2s). Treat timings as tuning targets, not rigid requirements.

## Navigation and camera
- Overview: fit all primary nodes to view and show names/relationships.
- Focus: frame selected content at a readable scale; let surrounding connections suggest spatial continuity. Vary framing by content rather than use one fixed zoom for every section.
- Inspect: detailed case study, article or credential opens a readable panel, with return to prior canvas position.
- Guided execution, free pan/zoom and quick navigation coexist. Include minimap, fit-to-view, Home, Back, direct Contact and a clear path to all five main nodes. Do not require every node to be visited.
- Follow the Signal: on selection, illuminate only the relevant path, animate a small signal along it, move camera toward destination and reveal content. Target ordinary transitions around 400-800ms; avoid long detours for direct navigation. Cancel/replace pending transitions on new input; never trap visitors in a running animation.
- In M1C, inactive connections stay neutral. Reserve blue for the current execution path. Restore the previous path to neutral when execution ends or the visitor switches branches. Keep visited-state cues distinct from the active signal.
- Visual history: track visited nodes and traversed edges in session state; use checkmarks and subdued highlights. Optional local persistence across reloads is a later choice; avoid tracking personal information. No locked content, gamification or mandatory completion.
- Semantic zoom is a proposed enhancement: show icon/name at a distance, preview as approaching, readable details when focused. Use stable size/layout and thresholds to avoid jitter. Implement only after baseline camera behavior is reliable.

## Cursor repulsion (approved addition)
Subtle interactive dot grid: dots displace away from pointer within a small radius and spring/ease back to original positions. Neutral dots on #0A0A0A; avoid constant particle motion or excessive blue glow. Implement as a non-interactive visual layer behind nodes, ideally Canvas 2D with requestAnimationFrame, resize and pixel-ratio handling, bounded dot count and cleanup. Listen to pointer movement from workspace without intercepting clicks or panning. Pause when hidden or idle where practical. On touch and reduced motion, default to a static grid. Keep the background lightweight. Grid must not look like stars or space.

## Accessibility and mobile
Respect prefers-reduced-motion, replace cinematic transitions with immediate/short transitions, provide semantic buttons and meaningful names, visible keyboard focus, keyboard navigation and readable text independent of canvas scale. Do not rely on color alone. On mobile, use a guided vertical/touch-friendly workflow with readable panels, not a tiny desktop graph. Direct links and conventional reading/navigation alternatives must be available in production. Screen reader users must reach all content.

## Figma limitations
V.01 is a click-through design reference, not an actual continuously pannable web canvas. Smart Animate is an approximation. The real camera, history, dot grid, semantic zoom and n8n functionality must be implemented and tested in code.
