import { openFeedback } from "./dialog.js"

const endpoint = new URL(import.meta.url).origin

export function open(projectKey: string, onSubmitted?: (receipt: { number: number }) => void) {
  return openFeedback({ endpoint, projectKey, onSubmitted })
}

class HintRelayFeedback extends HTMLElement {
  private dispose?: () => void

  connectedCallback() {
    const trigger = document.createElement("button")
    trigger.type = "button"
    trigger.textContent = this.getAttribute("label") || "Feedback"
    trigger.onclick = () => {
      this.dispose?.()
      this.dispose = open(this.getAttribute("project-key") ?? "", (detail) =>
        this.dispatchEvent(new CustomEvent("submitted", { detail })))
    }
    this.replaceChildren(trigger)
  }

  disconnectedCallback() {
    this.dispose?.()
  }
}

if (!customElements.get("hintrelay-feedback")) {
  customElements.define("hintrelay-feedback", HintRelayFeedback)
}
