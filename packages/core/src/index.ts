export interface Project {
  readonly projectKey: string
}

/** A project key is a public destination identifier, never a service credential. */
export function project(projectKey: string): Project {
  const key = projectKey.trim()
  if (!key) throw new TypeError("A project key is required.")
  return Object.freeze({ projectKey: key })
}
