export interface Config {
  endpoint: string
  projectKey?: string
}

const publicKey = /^pk_[0-9a-f]{32}$/
const projectFragment = "#projectKey="

export function saveProject(endpoint: string, key?: string) {
  const storageKey = `hintrelay-demo:${endpoint}`
  try {
    if (key) sessionStorage.setItem(storageKey, key)
    else sessionStorage.removeItem(storageKey)
  } catch {
    // The current page still works when the browser blocks storage.
  }
}

export function initialProject(endpoint: string) {
  if (location.hash.startsWith(projectFragment)) {
    const key = location.hash.slice(projectFragment.length)
    history.replaceState(history.state, "", location.pathname + location.search)
    // A broken link must never route feedback to the sandbox or a previous project.
    if (!publicKey.test(key)) return null
    saveProject(endpoint, key)
    return key
  }
  try {
    const key = sessionStorage.getItem(`hintrelay-demo:${endpoint}`)
    if (key && publicKey.test(key)) return key
  } catch {
    // Storage is optional.
  }
}

export function readProjectKey(input: string) {
  const value = input.trim()
  if (publicKey.test(value)) return value
  const keys = [...value.matchAll(/\b(?:projectKey|project-key)\s*=\s*["'](pk_[0-9a-f]{32})["']/g)]
  if (keys.length === 1 && !value.includes("hr_read_")) return keys[0]?.[1]
}

export async function loadConfig(): Promise<Config> {
  const response = await fetch("/config.json", { cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer" })
  if (!response.ok) throw new Error("Missing demo configuration.")
  const { endpoint, projectKey } = await response.json()
  const url = new URL(endpoint)
  const local = url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname)
  if (url.origin !== endpoint || (!local && url.protocol !== "https:") ||
      (projectKey && !publicKey.test(projectKey))) {
    throw new Error("Invalid demo configuration.")
  }
  return { endpoint, projectKey }
}
