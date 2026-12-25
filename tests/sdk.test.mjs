import { test } from "node:test"
import assert from "node:assert/strict"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { Feedback } from "@hintrelay/react"
import { mountFeedback } from "@hintrelay/widget"
import { project } from "../packages/core/dist/index.js"

test("project keys are normalized and blank keys fail", () => {
  assert.deepEqual(project("  example "), { projectKey: "example" })
  assert.throws(() => project(" \n "), /project key/)
})

test("a widget removes its listener and owned button on disposal", () => {
  const trigger = new EventTarget()
  let attached = false
  trigger.remove = () => { attached = false }
  const parent = {
    ownerDocument: { createElement: () => trigger },
    append: () => { attached = true },
  }
  const opened = []
  const dispose = mountFeedback(parent, "example", value => opened.push(value))
  assert.equal(attached, true)
  assert.equal(trigger.type, "button")
  trigger.dispatchEvent(new Event("click"))
  dispose()
  assert.equal(attached, false)
  trigger.dispatchEvent(new Event("click"))
  assert.deepEqual(opened, [{ projectKey: "example" }])
})

test("React can render the trigger on a server without a DOM", () => {
  const output = renderToStaticMarkup(createElement(Feedback, {
    projectKey: "example", onOpen: () => assert.fail("unexpected callback"),
  }))
  assert.equal(output, '<button type="button">Feedback</button>')
})
