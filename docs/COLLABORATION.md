# GitHub collaboration

[Issues](https://github.com/lncekent/lance-automation/issues) hold the work and acceptance criteria. [Milestones](https://github.com/lncekent/lance-automation/milestones) group that work by phase. [Pull requests](https://github.com/lncekent/lance-automation/pulls) show the changes and verification evidence.

## Responsibilities

- **Lance, Project Manager** sets requirements, resolves material conflicts, approves scope and gives final acceptance. Merging requires his explicit authorization.
- **ChatGPT, Project Strategist and QA Reviewer** independently reads the repository, reviews design, architecture and documentation, and reports QA findings against the issue criteria.
- **Codex, Software Developer** maintains issues, milestones, PRs and project documentation. Codex implements approved changes, tests them, records evidence and responds to review findings.

## Working agreement

1. **Find the work.** Search open and closed issues and milestones before creating anything. Reuse an existing match. Each [feature issue](../.github/ISSUE_TEMPLATE/feature.md) needs a concise objective, requirements, testable acceptance criteria and relevant Figma V.01 frames. Assign it to one milestone. M1 tracks the integrated journey and M1A–M1D hold individual phase tasks.
2. **Confirm scope.** Read the issue, discussion, [agent guidance](../AGENTS.md), [roadmap](ROADMAP.md), [handoff](DEVELOPER_HANDOFF.md) and applicable specs. A backlog entry alone does not authorize implementation. Refer design or architecture conflicts to Lance.
3. **Work on a dedicated branch.** Inspect status and preserve local changes. Base new branches on current `main` using `feature/<milestone>-<description>`, `fix/<issue>-<description>` or `docs/<issue>-<description>`. Keep `feature/m1a-visual-foundation` for the existing preview. Never force push, reset history or discard another contributor's changes.
4. **Verify and document.** Run the [project checks](ARCHITECTURE.md#local-setup-powershell) and `git diff --check`. For UI work, check relevant frames, responsive layouts, keyboard access and reduced motion. Record actual results, limitations and blockers in the issue or PR. Update the handoff, roadmap and [decisions](DECISIONS.md) as relevant. Keep secrets and private data out of this public repository and its attachments.
5. **Submit for review.** Obtain authorization for commits, pushes and [PR submission](../.github/PULL_REQUEST_TEMPLATE.md) unless already granted. Target `main` and use `Refs #123` with the real issue number while acceptance is pending. Include the revision, evidence and remaining gaps. Keep PRs current as fixes are verified. ChatGPT reviews independently and Lance has final approval.
6. **Reconcile progress.** Keep verified work open until Lance accepts it. Close only after verification and approval. Use `Closes #123` only when automatic closure on an authorized merge is appropriate. Close a milestone only after its required issues are accepted and Lance approves the phase. Never infer approval from a passing build, a phase change or a PR.

Until the templates reach `main`, use their local contents when preparing issues and PRs. No extra labels, project board or automation are required.
