import { Feedback } from "@hintrelay/react"
import { useState } from "react"

export default function App({ endpoint, projectKey }: { endpoint: string; projectKey: string }) {
  const [message, setMessage] = useState("")
  return (
    <>
      <Feedback endpoint={endpoint} projectKey={projectKey}
        onSubmitted={({ number }) => setMessage(`Saved as #${number}.`)} />
      <p role="status">{message}</p>
    </>
  )
}
