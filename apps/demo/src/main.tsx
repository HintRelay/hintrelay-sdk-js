import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { Button } from "@/components/ui/button"
import { App } from "./App"
import { loadConfig } from "./destination"
import "./styles.css"

const root = createRoot(document.getElementById("root")!)
loadConfig().then(config => {
  root.render(<StrictMode><App config={config} /></StrictMode>)
}).catch(() => {
  root.render(
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 p-6">
      <h1 className="text-xl font-semibold">Could not load the demo settings.</h1>
      <Button onClick={() => location.reload()}>Try again</Button>
    </main>
  )
})
