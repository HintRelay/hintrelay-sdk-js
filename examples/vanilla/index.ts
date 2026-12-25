import { mountFeedback, openFeedback } from "@hintrelay/widget"

export function attachExample(container: HTMLElement, endpoint: string, projectKey: string) {
  let close: (() => void) | undefined
  const remove = mountFeedback(container, projectKey, () => {
    close = openFeedback({ endpoint, projectKey })
  })
  return () => {
    close?.()
    remove()
  }
}
