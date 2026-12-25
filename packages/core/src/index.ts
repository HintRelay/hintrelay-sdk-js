export interface Project {
  readonly projectKey: string
}

export interface FeedbackReport {
  title: string
  description: string
  expected?: string
}

export interface Receipt {
  number: number
}

/** A project key is a public destination identifier, never a service credential. */
export function project(projectKey: string): Project {
  const key = projectKey.trim()
  if (!key) throw new TypeError("A project key is required.")
  return Object.freeze({ projectKey: key })
}

export class FeedbackError extends Error {
  constructor(readonly status: number) {
    super(status === 429
      ? "Please try again in a minute."
      : "Could not send feedback. Check the form and try again.")
  }
}

export async function submitFeedback(
  endpoint: string,
  destination: Project,
  report: FeedbackReport,
  requestId: string = crypto.randomUUID(),
): Promise<Receipt> {
  const response = await fetch(new URL("/v1/feedback", endpoint), {
    method: "POST",
    credentials: "omit",
    redirect: "error",
    referrerPolicy: "no-referrer",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      projectKey: destination.projectKey,
      requestId,
      title: report.title,
      description: report.description,
      expected: report.expected ?? "",
    }),
    signal: AbortSignal.timeout(15000),
  })
  if (!response.ok) throw new FeedbackError(response.status)
  const receipt: unknown = await response.json()
  if (!receipt || typeof receipt !== "object" || !("number" in receipt) ||
      typeof receipt.number !== "number" || !Number.isSafeInteger(receipt.number) || receipt.number < 1) {
    throw new Error("Missing feedback receipt.")
  }
  return { number: receipt.number }
}
