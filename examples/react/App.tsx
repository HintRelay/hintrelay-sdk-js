import { Feedback } from "@hintrelay/react"
import { useState } from "react"

export default function App() {
  const [message, setMessage] = useState("")
  return (
    <>
      <Feedback projectKey="example" onOpen={() => setMessage("Feedback requested.")} />
      <p role="status">{message}</p>
    </>
  )
}
