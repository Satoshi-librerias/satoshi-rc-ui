# Quality assurance

## Scope

Use this skill for changes to `satoshi-rc-ui` that affect components, public
APIs, dependencies, security-sensitive data handling, or runtime performance.

## Required checks

1. Add or update a unit test for every component added or changed.
2. Keep statements, branches, functions, and lines at 100% coverage.
3. Run `npm run test:security` for URL handling, escaping, storage, and
   encryption regressions.
4. Run `npm run test:performance` for component load and rerender budgets.
5. Run `npm run audit:security`; production dependencies must have zero
   vulnerabilities and high-severity development vulnerabilities must be
   resolved before completion.
6. Run `npm run lint`, `npm run format:check`, `npm run build:lib`, and
   `npm run test:coverage`.

## Performance rules

- Measure render and rerender behavior with representative component counts.
- Set explicit budgets and fail when a budget is exceeded.
- Prefer memoization, stable callbacks, and reduced component depth before
  weakening a budget.
- Do not add a benchmark dependency when Vitest and `performance.now()` cover
  the required behavior.

## Security rules

- Reject unsafe URL schemes before rendering href attributes.
- Never render untrusted HTML.
- Keep encrypted preferences authenticated and fail closed.
- Never commit secrets or generated dependency lockfiles.
