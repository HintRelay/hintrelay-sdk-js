# Integration notes

[Vanilla](../examples/vanilla/index.ts) mounts a button and returns a disposer. [React](../examples/react/App.tsx) handles a receipt in `onSubmitted`. [Next.js](../examples/nextjs/FeedbackExample.tsx) marks the client boundary.

The browser element accepts a `label` attribute and emits a `submitted` event with `detail.number`. A custom form can call `submitFeedback` from `@hintrelay/core`. Reuse the same request ID when retrying the same report. Supply a new ID after editing its content. A custom React `onOpen` callback replaces the built-in dialog.

Only the public project key belongs in client code. The widget omits credentials and the referrer, and sends only the entered text and a random request ID. Limit third-party scripts and network requests to your trusted HintRelay origin.

## React demo

The [React app](../apps/demo) displays sample daily sales. The selected period drives the chart, totals and CSV export. The SDK opens its own dialog. Only the fields entered in that dialog go to HintRelay. The sample data never leaves the browser.

- Run `pnpm demo` from the repository root. Vite proxies `/config.json` to the hosted demo so local development can use the same test sandbox. Submissions create real issues. The browser tests intercept configuration and submissions.
- Run `pnpm build:demo` for a production build. The container serves `apps/demo/dist` and exposes the public `HINTRELAY_ENDPOINT` origin and `HINTRELAY_PROJECT_KEY` via `/config.json`. Supply these at runtime. Never pass an access token or user password.
- **Integrate → Open React demo** passes the public key in a [URL fragment](https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Fragment) (`#projectKey=pk_…`). The demo removes the fragment from the address bar, validates the key and selects the project for this tab. The key takes precedence over a previous selection. A malformed key blocks submission.
- The server configuration fixes the endpoint. Pasted snippets provide only a public key. The app never evaluates code or fetches issues.

## Release preparation

Review changesets weekly. `pnpm build` creates `dist/widget.js` and `dist/hintrelay-react.tgz` for direct distribution by the service. They are previews. No package is published to npm by CI. Verify scope ownership, licensing, provenance and compatibility before publishing.
