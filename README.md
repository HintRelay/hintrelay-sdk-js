# HintRelay Web and React

Capture in-app feedback in a HintRelay project. Get a public project key and the service URL from **Integrate** in the project inbox.

## Try the React demo

[Open the demo](https://hintrelay-react-demo-799195012239.europe-west4.run.app/) and select **Give feedback** to send a real report to a shared sandbox. Use sample data only.

To send reports to your own inbox, select a project in [HintRelay](https://hintrelay-799195012239.europe-west4.run.app/) and choose **Integrate → Open React demo**. The new tab is ready to use. Submit feedback and refresh that project's inbox to see the issue.

You can also select **Use my project** in the demo and paste a public key or the **Add a feedback button** snippet from **Integrate → React**. The selection applies to the current tab. **Change project → Use demo project** restores the sandbox.

The [demo source](apps/demo/src/App.tsx) imports `Feedback` from `@hintrelay/react`. To run it locally, install the workspace dependencies with `pnpm install --frozen-lockfile` and run `pnpm demo`. See the [integration notes](docs/README.md) for configuration.

## React

Install the preview from your trusted HintRelay service. The archive bundles the widget and uses your existing React installation. Keep the local archive alongside `package.json` for repeat installs.

```sh
curl -fsSLo hintrelay-react.tgz https://YOUR_HOST/hintrelay-react.tgz && npm install ./hintrelay-react.tgz
```

```tsx
import { Feedback } from "@hintrelay/react"

export function App() {
  return <Feedback endpoint="https://YOUR_HOST" projectKey="pk_YOUR_PROJECT" />
}
```

## Web

```html
<script type="module" src="https://YOUR_HOST/widget.js"></script>
<hintrelay-feedback project-key="pk_YOUR_PROJECT"></hintrelay-feedback>
```

Both triggers open the same dialog. The form sends a title, description and optional expected behavior. It never needs a login or a privileged key. Use HTTPS or localhost.

## Development

Use Node.js 24+ and pnpm 10.15.1. Run `pnpm install --frozen-lockfile` and `pnpm check` to build the four packages, browser module, preview tarball and demo, type-check the examples and run the unit tests. Run `pnpm exec playwright install --only-shell chromium` and `pnpm test:browser` to exercise both clients, the demo CSV export and project selection. See [integration notes](docs/README.md).
