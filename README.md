# HintRelay JavaScript SDK

TypeScript packages for the browser, React and embeddable widgets. This initial workspace provides a local trigger and callback. It sends no requests, stores no feedback and has no published release.

| Package | Entry point |
| --- | --- |
| `@hintrelay/core` | Validate a public project key |
| `@hintrelay/browser` | Bind an existing button and return a cleanup function |
| `@hintrelay/widget` | Mount and remove a button |
| `@hintrelay/react` | Render a React trigger |

## Local checks

With Node.js 24 or newer and pnpm 10.15.1, run `pnpm install --frozen-lockfile` and `pnpm check`. The check builds ESM and declarations, type-checks [examples](examples) and runs tests.

See [integration notes](docs/README.md) for examples and the release process.
