import { useState, type SubmitEvent } from "react"
import { Layers, SlidersHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Textarea } from "@/components/ui/textarea"
import { readProjectKey, type Config } from "./destination"

interface PickerProps {
  config: Config
  selected?: string
  receipt?: number
  onChange: (key?: string) => void
}

export function ProjectPicker({ config, selected, receipt, onChange }: PickerProps) {
  const [open, setOpen] = useState(false)
  const [invalid, setInvalid] = useState(false)
  const title = selected ? "Change project" : "Use my project"

  function choose(key?: string) {
    onChange(key)
    setOpen(false)
  }

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const value = new FormData(event.currentTarget).get("key")
    const key = readProjectKey(String(value))
    if (key) choose(key)
    else setInvalid(true)
  }

  return (
    <Item className="gap-4 px-0 sm:px-2">
      <ItemMedia className="size-12 rounded-lg bg-muted"><Layers /></ItemMedia>
      <ItemContent>
        <ItemTitle>
          {selected ? `Your project · …${selected.slice(-6)}` : config.projectKey ? "Demo project" : "No project selected"}
        </ItemTitle>
        <ItemDescription className="line-clamp-none" aria-live="polite">
          {receipt && `Saved as #${receipt}. `}
          {selected ? (
            <>Feedback goes to your project in this tab. <a href={config.endpoint} target="_blank" rel="noreferrer">Open HintRelay</a></>
          ) : config.projectKey ? "Feedback goes to a shared sandbox. Use sample data only." : "Choose a project to enable feedback."}
        </ItemDescription>
      </ItemContent>
      <ItemActions className="max-sm:w-full">
        <Dialog open={open} onOpenChange={next => { setOpen(next); setInvalid(false) }}>
          <DialogTrigger render={<Button variant="outline" size="lg" className="max-sm:w-full" />}>
            <SlidersHorizontal data-icon="inline-start" /> {title}
          </DialogTrigger>
          <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-md">
            <DialogHeader>
              <DialogTitle>{title}</DialogTitle>
              <DialogDescription>
                In <a href={config.endpoint} target="_blank" rel="noreferrer">HintRelay</a>,
                open your project and choose Integrate → React. Copy the “Add a feedback button” snippet.
              </DialogDescription>
            </DialogHeader>
            <form className="flex flex-col gap-5" onSubmit={submit}>
              <FieldGroup>
                <Field data-invalid={invalid || undefined}>
                  <FieldLabel htmlFor="key">Public project key or snippet</FieldLabel>
                  <Textarea id="key" name="key" required maxLength={4096} rows={3} placeholder="pk_…"
                    className="max-h-44 font-mono" autoComplete="off" spellCheck={false}
                    aria-invalid={invalid} aria-describedby={invalid ? "key-error" : "key-help"}
                    onInput={() => setInvalid(false)} />
                  {invalid && <FieldError id="key-error">Enter a public pk_ key or a snippet with one project key.</FieldError>}
                  <FieldDescription id="key-help">
                    Only the public key is kept in this tab. Never paste passwords or access tokens.
                  </FieldDescription>
                </Field>
              </FieldGroup>
              <DialogFooter>
                {selected && config.projectKey ? (
                  <Button type="button" variant="outline" onClick={() => choose()}>Use demo project</Button>
                ) : (
                  <DialogClose render={<Button type="button" variant="outline" />}>Cancel</DialogClose>
                )}
                <Button type="submit">Use project</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </ItemActions>
    </Item>
  )
}
