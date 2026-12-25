# HintRelay Web and React

Capture in-app feedback in a HintRelay project. Get a public project key and the service URL from **Integrate** in the project inbox.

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

Use Node.js 24+ and pnpm 10.15.1. Run `pnpm install --frozen-lockfile` and `pnpm check` to build the four packages, browser module and preview tarball, type-check the examples and run the tests. Run `pnpm exec playwright install --only-shell chromium` and `pnpm test:browser` to exercise both built clients in a mobile viewport. See [integration notes](docs/README.md).
