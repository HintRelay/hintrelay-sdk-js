# Integration notes

[Vanilla](../examples/vanilla/index.ts) returns a disposer. Call it when the host unmounts. [React](../examples/react/App.tsx) handles a click locally. [Next.js](../examples/nextjs/FeedbackExample.tsx) exposes the same example as a client component. These are integration snippets, not standalone applications.

Pass a public project key. Keep provider tokens and administrative credentials out of browser bundles. Replace the callback with an authorized capture flow once the hosted API is available.

## Release preparation

Run `pnpm changeset` for changes affecting consumers and review pending changes weekly. Use semantic versions and test new builds against supported contracts. Before publishing, verify ownership of the npm scope, license terms and provenance. CI only validates the workspace.
