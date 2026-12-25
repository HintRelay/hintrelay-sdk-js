"use client"

import { project } from "@hintrelay/core"
import { openFeedback } from "@hintrelay/widget"
import { useEffect, useRef } from "react"

export type FeedbackProps = {
  projectKey: string
  label?: string
} & (
  | { endpoint: string; onSubmitted?: (receipt: { number: number }) => void; onOpen?: never }
  | { onOpen: (project: { readonly projectKey: string }) => void; endpoint?: never }
)

export function Feedback(props: FeedbackProps) {
  const { projectKey, label = "Feedback", endpoint } = props
  const dispose = useRef<(() => void) | undefined>(undefined)
  useEffect(() => () => dispose.current?.(), [projectKey, endpoint])

  function show() {
    if (props.onOpen) return props.onOpen(project(projectKey))
    dispose.current?.()
    dispose.current = openFeedback({ projectKey, endpoint: props.endpoint, onSubmitted: props.onSubmitted })
  }

  return <button type="button" onClick={show}>{label}</button>
}
