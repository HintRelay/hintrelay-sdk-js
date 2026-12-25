import { project, type Project } from "@hintrelay/core"

export function bindFeedback(
  trigger: HTMLButtonElement,
  projectKey: string,
  onOpen: (project: Project) => void,
): () => void {
  const destination = project(projectKey)
  const open = () => onOpen(destination)
  trigger.addEventListener("click", open)
  return () => trigger.removeEventListener("click", open)
}
