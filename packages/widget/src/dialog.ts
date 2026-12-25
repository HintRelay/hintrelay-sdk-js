import { FeedbackError, project, submitFeedback, type Receipt } from "@hintrelay/core"
import { template } from "./template.js"

export interface FeedbackOptions {
  projectKey: string
  endpoint: string
  onSubmitted?: (receipt: Receipt) => void
}

/** Return a disposer so a host can also close the dialog when it unmounts. */
export function openFeedback({ projectKey, endpoint, onSubmitted }: FeedbackOptions) {
  const destination = project(projectKey)
  const host = document.createElement("div")
  const root = host.attachShadow({ mode: "open" })
  root.innerHTML = template
  const dialog = root.querySelector("dialog")!
  const form = root.querySelector("form")!
  const send = form.querySelector("button")!
  const error = form.querySelector("output")!
  const success = root.querySelector("section")!
  const close = root.querySelector<HTMLButtonElement>("[data-close]")!
  let requestId = crypto.randomUUID()
  let sending = false
  let disposed = false

  function dispose() {
    disposed = true
    dialog.close()
    host.remove()
  }

  close.onclick = dispose
  dialog.onclose = dispose
  dialog.oncancel = (event) => {
    if (sending) event.preventDefault()
  }
  form.oninput = () => {
    requestId = crypto.randomUUID()
    error.textContent = ""
  }
  form.onsubmit = async (event) => {
    event.preventDefault()
    if (sending) return
    const values = new FormData(form)
    const value = (name: string) => String(values.get(name) ?? "").trim()
    const title = value("title")
    const description = value("description")
    if (!title || !description) {
      error.textContent = "Enter a title and describe what happened."
      return
    }
    sending = true
    form.querySelector("fieldset")!.disabled = true
    close.disabled = true
    send.textContent = "Sending…"
    error.textContent = ""
    let receipt: Receipt
    try {
      receipt = await submitFeedback(endpoint, destination,
        { title, description, expected: value("expected") }, requestId)
    } catch (reason) {
      error.textContent = reason instanceof FeedbackError
        ? reason.message : "Could not send feedback. Check your connection and try again."
      return
    } finally {
      sending = false
      form.querySelector("fieldset")!.disabled = false
      close.disabled = false
      send.textContent = "Send feedback"
    }
    if (disposed) return
    form.hidden = true
    success.hidden = false
    success.textContent = `Thank you. Your feedback was saved as #${receipt.number}.`
    close.textContent = "Done"
    close.focus()
    onSubmitted?.(receipt)
  }
  document.body.append(host)
  dialog.showModal()
  return dispose
}
