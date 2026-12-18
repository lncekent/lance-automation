# Spatial interaction and motion specification

## Main flow
Trigger -> signal propagation -> camera reveal -> Meet Lance -> Switch -> chosen node. Opening happens in the same canvas environment. No artificial loading screen. Provide skip intro and keyboard activation. Proposed intro duration around 2.2s: immediate response, pulse (0.2s), connection/headline change (0.5s), camera travel (0.8s onward), destination reveal (1.4-2.2s). Treat timings as tuning targets, not rigid requirements.

While awaiting input, a single Signal Blue outline expands and fades around Execute workflow every 2.8 seconds. Keep the solid blue square, lightning icon and label still. Omit static rings. Brighten the action slightly on hover and show keyboard focus. Stop the idle pulse on activation and disable it for reduced motion. Retain the click sequence and fade the outgoing composition over the start of React Flow travel. Skip, Continue and reduced motion bypass travel.

## Navigation and camera
- Overview: fit all primary nodes to view and show names/relationships.
- Focus: frame selected content at a readable scale; let surrounding connections suggest spatial continuity. Vary framing by content rather than use one fixed zoom for every section.
- M2 offers five Switch choices and the same destinations in Quick access via Overview. The header and Meet open Contact directly. Meet metrics open Projects, About Me and Achievements respectively. Projects links service inquiries to Contact.
- Contact validates required fields and email format locally. Focus the first invalid field and associate each error with its input. On success, focus an explicit simulation message stating that nothing was sent. Live delivery belongs to M5.
- Case studies, long articles and credentials open as readable panels with shareable links. Keep short updates inline. Direct URLs and refresh bypass the Trigger. Missing records provide links back to the collections.
- Move focus to the inspection heading and keep the underlying graph inert. Escape, Back and the collection return control restore the source link, list scroll and camera. Reframe after resize and keep the link visible. Browser Forward reopens the record. On direct entry, the return control and Escape lead to the collection while browser Back follows the visitor’s history.
- Guided execution, free pan/zoom and quick navigation coexist. Include minimap, fit-to-view, Home, Back, direct Contact and a clear path to all five main nodes. Do not require every node to be visited.
- Follow the Signal: on selection, illuminate only the relevant path, animate a small signal along it, move camera toward destination and reveal content. Target ordinary transitions around 400-800ms; avoid long detours for direct navigation. Cancel/replace pending transitions on new input; never trap visitors in a running animation.
- Use solid lines throughout. Inactive connections are neutral gray (#626262). Draw the current route in slightly thicker Digital Blue (#2563EB). Overlay only the executing edge with Signal Blue (#60A5FA) and a moving pulse. Interruption removes the pulse and retains the last completed route.
- Derive the route from incoming graph connections between the destination and Trigger in either layout. Update it on arrival. Back to a node, Home and returning to Switch shorten the route. Switching branches turns the previous branch gray. Overview keeps the latest route and identifies its endpoint for assistive technology.
- Direct navigation highlights the logical route. For example, jumping from Meet Lance to Projects highlights the route through Switch. Switch gets a checkmark only if the visitor has actually reached it.
- Resize during travel finishes the pending trip once at its new framing. Synchronize the camera, heading focus, history and Back destination. A manual takeover or replacement cancels the old signal and focus request. Later resize cannot revive it.
- Keep checkmarks and accessible visited names for all completed stops through route changes, including revisiting Trigger. Reload clears this session history. Never credit an abandoned destination. No locked content, gamification or mandatory completion.
- Semantic zoom is a proposed enhancement: show icon/name at a distance, preview as approaching, readable details when focused. Use stable size/layout and thresholds to avoid jitter. Implement only after baseline camera behavior is reliable.

## Cursor repulsion (approved addition)
Use 1 px radius dots in #383838 on #0A0A0A at the original 24 px spacing. Ease dots within 120 CSS pixels of the mouse outward by up to 30 pixels. Hold displacement while the pointer remains still. Ease back as it moves away, leaves or loses window focus. Stop requesting frames once settled in either position. Keep Canvas 2D behind the controls, transparent to input and bounded across resize and pixel density changes. Clear the overlay when hidden. Touch and reduced motion use the static grid.

## Accessibility and mobile
On arrival, return the reading panel to its top and focus the visible destination heading. Home must do this even when the current panel is already Meet Lance. Keep keyboard focus visible and allow Tab to reach actions below the fold. Use Quick access or Fit view for a keyboard alternative to minimap exploration. Overview names the current endpoint and visited cards announce their status.

Respect prefers-reduced-motion, replace cinematic transitions with immediate/short transitions, provide semantic buttons and meaningful names, visible keyboard focus, keyboard navigation and readable text independent of canvas scale. Do not rely on color alone. On mobile, use a guided vertical/touch-friendly workflow with readable panels, not a tiny desktop graph. Direct links and conventional reading/navigation alternatives must be available in production. Screen reader users must reach all content.

## Figma limitations
V.01 is a click-through design reference, not an actual continuously pannable web canvas. Smart Animate is an approximation. The real camera, history, dot grid, semantic zoom and n8n functionality must be implemented and tested in code.
