export { openFeedback, type FeedbackOptions } from "./dialog.js"
import { bindFeedback } from "@hintrelay/browser"
import type { Project } from "@hintrelay/core"

export function mountFeedback(
  parent: HTMLElement,
  projectKey: string,
  onOpen: (project: Project) => void,
  label = "Feedback",
): () => void {
  const trigger = parent.ownerDocument.createElement("button")
  trigger.type = "button"
  trigger.textContent = label
  const unbind = bindFeedback(trigger, projectKey, onOpen)
  parent.append(trigger)
  return () => {
    unbind()
    trigger.remove()
  }
}
