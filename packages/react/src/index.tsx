"use client"

import { project, type Project } from "@hintrelay/core"

export interface FeedbackProps {
  projectKey: string
  onOpen: (project: Project) => void
  label?: string
}

export function Feedback({ projectKey, onOpen, label = "Feedback" }: FeedbackProps) {
  const destination = project(projectKey)
  return (
    <button type="button" onClick={() => onOpen(destination)}>
      {label}
    </button>
  )
}
