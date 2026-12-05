## Summary

<!-- Briefly describe what this PR changes and why. -->

## Linked Issue

Closes #

## Type of Change

- [ ] Bug fix (non-breaking change fixing an issue)
- [ ] Feature / Enhancement (non-breaking change adding functionality)
- [ ] Refactor (code structure improvement without changing external behavior)
- [ ] Documentation / Workflow
- [ ] Tests

## Verification Performed

- [ ] `npx tsc --noEmit` passes with zero errors
- [ ] `npm run lint` passes without introducing new errors/warnings
- [ ] `npm run build` succeeds
- [ ] Automated unit tests pass
- [ ] Affected routes verified locally in the browser

## Code Review Checklist

- [ ] **Type Safety:** No unnecessary `any` types or unsafe casts
- [ ] **Security:** No secrets, `.env` values, private URLs, or personal data included
- [ ] **React & Performance:** Proper hook dependencies/cleanups; lazy-loaded routes and image optimizations preserved
- [ ] **Maintainability:** Scoped, readable changes without unnecessary duplication
- [ ] **Scope:** Only files relevant to the linked Issue were modified
