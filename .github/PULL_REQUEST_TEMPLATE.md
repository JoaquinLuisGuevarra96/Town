## Summary

<!-- What changed and why. Link to task/requirement IDs. -->

Refs: <!-- T-###, FR-###, or "none (<reason>)" -->

## Conformance checklist

- [ ] Branch name matches `<type>/<kebab-description>`.
- [ ] Commit messages follow Conventional Commits (commitlint passes).
- [ ] No AI attribution trailers in commits or PR body.
- [ ] Tests pass locally (`bun run test`).
- [ ] Typecheck passes (`bunx tsc --noEmit`).
- [ ] State records valid (`bun run validate-state`).
- [ ] Mutation check passes (`bun run mutation-check`) where applicable.
- [ ] Docs updated in the same change when behavior/setup/interfaces changed.
- [ ] No secrets or stray files in the diff (`git diff --check`).
- [ ] Reviewer independence recorded (isolated / same-context / none) for controlled tasks.

## Verification

<!-- Commands run and their results. -->

## Notes

<!-- Anything else reviewers should know. -->
