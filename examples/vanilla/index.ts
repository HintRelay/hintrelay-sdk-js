import { mountFeedback } from "@hintrelay/widget"

export function attachExample(container: HTMLElement, output: HTMLElement) {
  return mountFeedback(container, "example", ({ projectKey }) => {
    output.textContent = `Feedback requested for ${projectKey}.`
  })
}
