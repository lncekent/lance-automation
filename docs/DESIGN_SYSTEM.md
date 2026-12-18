# Design system | V.01

Approved Figma file: https://www.figma.com/design/vAD09U0g1wai5YAP3t3O0O

| Frame | Direct reference |
|---|---|
| Trigger | [01](https://www.figma.com/design/vAD09U0g1wai5YAP3t3O0O?node-id=5-26) |
| Signal activation | [02](https://www.figma.com/design/vAD09U0g1wai5YAP3t3O0O?node-id=5-43) |
| Meet Lance | [03](https://www.figma.com/design/vAD09U0g1wai5YAP3t3O0O?node-id=5-62) |
| Switch | [04](https://www.figma.com/design/vAD09U0g1wai5YAP3t3O0O?node-id=5-121) |
| Overview | [05](https://www.figma.com/design/vAD09U0g1wai5YAP3t3O0O?node-id=5-166) |
| Project library | [06](https://www.figma.com/design/vAD09U0g1wai5YAP3t3O0O?node-id=5-241) |
| Project inspection | [07](https://www.figma.com/design/vAD09U0g1wai5YAP3t3O0O?node-id=5-319) |
| About | [08](https://www.figma.com/design/vAD09U0g1wai5YAP3t3O0O?node-id=5-361) |
| Activity log | [09](https://www.figma.com/design/vAD09U0g1wai5YAP3t3O0O?node-id=5-403) |
| Achievements | [10](https://www.figma.com/design/vAD09U0g1wai5YAP3t3O0O?node-id=5-445) |
| Contact | [11](https://www.figma.com/design/vAD09U0g1wai5YAP3t3O0O?node-id=5-487) |
| Confirmation | [12](https://www.figma.com/design/vAD09U0g1wai5YAP3t3O0O?node-id=5-541) |
| Mobile trigger | [13](https://www.figma.com/design/vAD09U0g1wai5YAP3t3O0O?node-id=5-563) |
| Mobile Meet Lance | [14](https://www.figma.com/design/vAD09U0g1wai5YAP3t3O0O?node-id=5-576) |
| Foundation | [15](https://www.figma.com/design/vAD09U0g1wai5YAP3t3O0O?node-id=5-603) |

## Colors
Official brand: Deep Navy #101828, Digital Blue #2563EB, Soft White #F8FAFC. Website deliberately uses near-black instead of navy for the canvas. The approved Figma foundation uses these semantic UI tokens:

| Token | Hex | Role |
|---|---|---|
| canvas | #0A0A0A | Main workspace |
| surface | #141414 | Nodes, panels |
| raised | #1C1C1E | Elevated elements |
| line | #333333 | Subtle decorative borders |
| connection | #626262 | Inactive edges and panel scrollbars |
| text | #F8FAFC | Primary text |
| secondary | #A1A1AA | Secondary text |
| decorative | #71717A | Decorative metadata; check contrast before use as text |
| accent | #2563EB | Primary actions and the solid current route |
| signal | #60A5FA | Executing connection, moving pulse and status labels |
| grid | #383838 | 1 px radius dots on the 24 px grid |

Blue represents action; keep idle states mainly monochrome. Theme tokens must permit future light mode, but do not implement the toggle yet. Verify WCAG contrast, especially small labels and blue buttons.

## Typography
Inter throughout, preferably via Next.js font optimization. Apple-inspired restraint, not an Apple clone. Figma text styles: Display 76/600, Hero 64/600, Heading 36/600, Subheading 24/600, Body 16/400, Label 12/500 (px/weight). Adapt responsively. Some hero compositions use larger display text as a deliberate variation. Use clear hierarchy, whitespace, moderate tight tracking, subtle borders and rounded corners.

## Components

Use frame 07 for case studies. Arrange workflow steps, input and output beside the problem and approach. Use a readable ordered list for the diagram and stack the steps vertically on compact screens. Keep the demo label explicit and describe unavailable tooling and results honestly. Full articles use a narrower reading column. Credential details pair public evidence with the selected issuer and date when available.

Use V.01 frames 03–06, 08–12 and 14 for M2. Preserve the conversational Switch, three-column profile and library layouts, activity list and split Contact panel. Stack content as panel width narrows. Use a dash for unpublished totals and visibly identify demo concepts. Keep the output preview and confirmation explicit about simulated delivery. Omit unavailable actions and links.

Keep the 80 px rounded-square Trigger and lightning icon from V.01. A single Signal Blue outline pulses around the idle action, with less expansion on compact screens. Omit static rings and disable the pulse for reduced motion. Retain subtle hover brightness, visible keyboard focus and the click sequence.

Use solid gray connections outside the active route. The active route is slightly thicker and Digital Blue. A brighter Signal Blue stroke and moving pulse identify execution. Node checkmarks remain visible on visited branches after their lines turn gray. See the [interaction rules](INTERACTION_SPEC.md#navigation-and-camera).

Preserve the Signal Blue focus outline on keyboard entry to headings, controls and cards. At the fitted Overview scale, compensate for camera zoom so the outline remains 2 CSS pixels wide. Keep Skip intro at least 44 CSS pixels high and compact metric labels at 12 px.

Trigger action, primary/secondary actions, compact workspace controls, node containers, conditional choices, metrics, minimap, inspection panels, state indicators, form fields. Use varied node layouts, not identical rectangles everywhere. No excessive glass, glows, gradients or outer-space scenery. The grid is subtle, not the focal point. Use real logo/portrait assets when supplied. Visual fidelity is evaluated against the Figma frames, not against generic dashboard templates.
