# Integration notes

[Vanilla](../examples/vanilla/index.ts) mounts a button and returns a disposer. [React](../examples/react/App.tsx) handles a receipt in `onSubmitted`. [Next.js](../examples/nextjs/FeedbackExample.tsx) marks the client boundary.

The browser element accepts a `label` attribute and emits a `submitted` event with `detail.number`. A custom form can call `submitFeedback` from `@hintrelay/core`. Reuse the same request ID when retrying the same report. Supply a new ID after editing its content. A custom React `onOpen` callback replaces the built-in dialog.

Only the public project key belongs in client code. The widget omits credentials and the referrer, and sends only the entered text and a random request ID. Limit third-party scripts and network requests to your trusted HintRelay origin.

## Release preparation

Review changesets weekly. `pnpm build` creates `dist/widget.js` and `dist/hintrelay-react.tgz` for direct distribution by the service. They are previews. No package is published to npm by CI. Verify scope ownership, licensing, provenance and compatibility before publishing.
