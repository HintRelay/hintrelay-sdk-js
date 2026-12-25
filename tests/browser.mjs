import assert from "node:assert/strict"
import { test } from "node:test"
import { build } from "esbuild"
import { chromium } from "playwright"

const host = "https://app.example.test"
const endpoint = "https://feedback.example.test"

async function reactPage() {
  const bundle = await build({
    stdin: {
      resolveDir: process.cwd(), loader: "jsx",
      contents: `
        import React from "react"
        import { createRoot } from "react-dom/client"
        import { Feedback } from "./dist/react/index.js"

        const app = createRoot(document.getElementById("app"))
        app.render(<Feedback endpoint="${endpoint}" projectKey="pk_example"
          onSubmitted={({ number }) => document.title = String(number)} />)
      `,
    },
    bundle: true, write: false,
  })
  return `<div id="app"></div><script>${bundle.outputFiles[0].text}</script>`
}

for (const client of ["Web", "React"]) {
  test(`${client} retries unchanged feedback safely and reports the saved number`, async t => {
    const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL })
    t.after(() => browser.close())
    const page = await browser.newPage({ viewport: { width: 375, height: 720 } })
    page.setDefaultTimeout(5000)
    const submissions = []
    const html = client === "React" ? await reactPage() : `
      <script type="module" src="${endpoint}/widget.js"></script>
      <hintrelay-feedback project-key="pk_example"></hintrelay-feedback>
      <script>
        document.querySelector("hintrelay-feedback").addEventListener("submitted", event => {
          document.title = String(event.detail.number)
        })
      </script>`
    const headers = { "Access-Control-Allow-Origin": "*" }
    await page.route(host + "/", route => route.fulfill({ contentType: "text/html", body: html }))
    await page.route(endpoint + "/widget.js", route =>
      route.fulfill({ path: "dist/widget.js", contentType: "text/javascript", headers }))
    await page.route(endpoint + "/v1/feedback", async route => {
      const request = route.request()
      submissions.push(request.postDataJSON())
      if (submissions.length < 3) return route.abort("connectionreset")
      return route.fulfill({ headers, json: { number: 42 } })
    })

    await page.goto(host)
    const button = name => page.getByRole("button", { name, exact: true })
    await button("Feedback").click()
    await page.getByLabel("Title").fill("Export failed")
    await page.getByLabel("What happened?").fill("No file")
    for (let i = 0; i < 2; i++) {
      await button("Send feedback").click()
      await page.getByText(/Could not send feedback/).waitFor()
    }
    await page.getByLabel("What happened?").fill("Only the header")
    await button("Send feedback").click()
    await button("Done").click()
    assert.equal(await page.title(), "42")
    assert.equal(submissions.length, 3)
    assert.deepEqual(submissions[0], submissions[1])
    assert.notEqual(submissions[2].requestId, submissions[0].requestId)
    assert.equal(submissions[2].description, "Only the header")
    assert.equal(submissions[2].projectKey, "pk_example")
    assert.equal(await page.locator("dialog").count(), 0)
  })
}
