import assert from "node:assert/strict"
import { test } from "node:test"
import { FeedbackError, project, submitFeedback } from "../packages/core/dist/index.js"

test("capture sends only the declared fields and never includes host credentials", async t => {
  const requestId = crypto.randomUUID()
  const send = t.mock.method(globalThis, "fetch", async () => Response.json({ number: 42 }))
  const receipt = await submitFeedback("https://example.test", project("pk_preview"),
    { title: "Export", description: "Empty file", privateNote: "private" }, requestId)
  assert.deepEqual(receipt, { number: 42 })
  const [url, options] = send.mock.calls[0].arguments
  assert.equal(url.href, "https://example.test/v1/feedback")
  assert.equal(options.credentials, "omit")
  assert.equal(options.referrerPolicy, "no-referrer")
  assert.deepEqual(JSON.parse(options.body), {
    projectKey: "pk_preview", requestId, title: "Export", description: "Empty file", expected: "",
  })
})

test("a rate limit produces a typed error without exposing server content", async t => {
  t.mock.method(globalThis, "fetch", async () => new Response("internal details", { status: 429 }))
  await assert.rejects(submitFeedback("https://example.test", project("pk_preview"),
    { title: "Export", description: "Empty file" }),
    error => error instanceof FeedbackError && error.status === 429 && !error.message.includes("internal details"))
})

test("an invalid response never produces a success receipt", async t => {
  t.mock.method(globalThis, "fetch", async () => Response.json({}))
  await assert.rejects(submitFeedback("https://example.test", project("pk_preview"),
    { title: "Export", description: "Empty file" }), /receipt/)
})
