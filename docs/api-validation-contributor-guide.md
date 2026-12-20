# API validation guide for contributors

Use this guide when improving project tracking endpoints or adding regression coverage.

## Core cases

- A valid project payload is accepted and returned with its identifier.
- A malformed identifier returns a clear client error.
- A valid identifier for a missing project returns not found.
- Required fields are validated consistently.
- Update and delete operations do not affect an unrelated project.

## Evidence to include

For each endpoint change, document:

- request method and route;
- representative request body;
- expected status code;
- important response fields;
- test command used;
- whether the change affects data isolation or validation.

## Suggested contributor task

Choose one endpoint and add a regression test for an edge case that is not currently covered. Keep the test deterministic, use the repository's existing test style, and explain why the case matters for project tracking workflows.

Before opening a pull request:

```bash
npm install --no-audit --no-fund
npm test
```

A focused contribution should include the test, its expected result, and a short note describing the user or workflow risk it prevents.