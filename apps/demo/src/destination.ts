export interface Config {
  endpoint: string
  projectKey?: string
}

const publicKey = /^pk_[0-9a-f]{32}$/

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
