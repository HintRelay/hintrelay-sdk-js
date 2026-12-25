import { useState } from "react"
import { Feedback } from "@hintrelay/react"
import { MessageCircle, MessageSquarePlus } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { ProjectPicker } from "./ProjectPicker"
import { SalesReport } from "./SalesReport"
import { readProjectKey, type Config } from "./destination"

export function App({ config }: { config: Config }) {
  const storageKey = `hintrelay-demo:${config.endpoint}`
  const [selected, setSelected] = useState(() => {
    try {
      return readProjectKey(sessionStorage.getItem(storageKey) ?? "")
    } catch {
      return undefined
    }
  })
  const [receipt, setReceipt] = useState<number>()
  const projectKey = selected ?? config.projectKey

  function select(key?: string) {
    setSelected(key)
    setReceipt(undefined)
    try {
      if (key) sessionStorage.setItem(storageKey, key)
      else sessionStorage.removeItem(storageKey)
    } catch {
      // The demo also works when the browser blocks storage.
    }
  }

  return (
    <>
      <header className="border-b">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-10">
          <div className="flex items-center gap-2">
            <MessageCircle strokeWidth={2.5} className="size-6 sm:size-7" />
            <span className="text-xl font-extrabold tracking-tight sm:text-2xl">HintRelay</span>
            <Separator orientation="vertical" className="mx-3 hidden data-vertical:h-5 data-vertical:self-auto sm:block" />
            <span className="hidden text-muted-foreground sm:inline">React demo</span>
          </div>
          {projectKey && (
            <div className="feedback-trigger">
              <MessageSquarePlus aria-hidden="true" />
              <Feedback endpoint={config.endpoint} projectKey={projectKey} label="Give feedback"
                onSubmitted={({ number }) => setReceipt(number)} />
            </div>
          )}
        </div>
      </header>
      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:gap-8 sm:px-8 sm:py-12">
        <SalesReport />
        <ProjectPicker config={config} selected={selected} receipt={receipt} onChange={select} />
      </main>
    </>
  )
}
