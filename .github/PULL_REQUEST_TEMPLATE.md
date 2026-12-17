## Linked issue and milestone

<!-- Use Refs #123 until verified and accepted. Use Closes #123 only for approved closure on merge. -->

## Changes and scope

<!-- Summarize the change, affected files, deliberate exclusions and any approved departures. -->

## Acceptance evidence

<!-- For significant UI changes, link reviewer-accessible evidence, usually one desktop and one mobile capture. Keep temporary artifacts in .qa/. For nonvisual work, use code review, test results and the handoff. See docs/COLLABORATION.md#visual-evidence. -->

| Issue criterion | Result | Evidence or remaining gap |
|---|---|---|
| | | |

## Verification

<!-- Record pass, fail or not run with a reason. Include versions or viewport sizes where useful. -->
| Check | Actual result |
|---|---|
| `npm.cmd run lint` | |
| `.\node_modules\.bin\tsc.cmd --noEmit --incremental false` | |
| `npm.cmd run build` | |
| `git diff --check` | |
| Relevant UI, keyboard, reduced-motion and manual checks | |

## Handoff and risks

- [ ] Updated `docs/DEVELOPER_HANDOFF.md` and relevant project documentation.
- [ ] Reviewed the diff and attachments for secrets, private data and unrelated changes.

<!-- Link the handoff entry. List limitations, blockers and outstanding decisions. -->

## Review

<!-- Link actual QA findings and Lance's decision when available. Leave pending items unchecked. -->
- [ ] QA findings resolved or remaining risks explicitly accepted by Lance.
- [ ] Lance approved the final revision.
- [ ] Lance explicitly authorized the merge.
