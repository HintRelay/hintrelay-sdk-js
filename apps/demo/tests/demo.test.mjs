import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { after, before, test } from "node:test"
import { fileURLToPath } from "node:url"
import { chromium } from "playwright"
import { preview } from "vite"

const endpoint = "https://feedback.example.test"
const sandbox = "pk_" + "a".repeat(32)
const project = "pk_" + "b".repeat(32)
let browser, server

before(async () => {
  server = await preview({
    root: fileURLToPath(new URL("../", import.meta.url)),
    configFile: false,
    preview: { host: "127.0.0.1", port: 0 },
  })
  browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL })
})

after(async () => {
  await browser?.close()
  await server?.close()
})

async function demo(t, width = 1103, fragment = "") {
  const page = await browser.newPage({ viewport: { width, height: 854 } })
  t.after(() => page.close())
  page.setDefaultTimeout(7500)
  const errors = []
  const reports = []
  page.on("pageerror", error => errors.push(error.message))
  await page.route("**/config.json", route =>
    route.fulfill({ json: { endpoint, projectKey: sandbox } }))
  await page.route(endpoint + "/v1/feedback", route => {
    reports.push(route.request().postDataJSON())
    return route.fulfill({
      headers: { "Access-Control-Allow-Origin": "*" },
      json: { number: reports.length },
    })
  })
  await page.goto(server.resolvedUrls.local[0] + fragment)
  const button = name => page.getByRole("button", { name, exact: true })
  async function send(key) {
    await button("Give feedback").click()
    await page.getByLabel("Title").fill("Export a week")
    await page.getByLabel("What happened?").fill("I downloaded the sample report.")
    await button("Send feedback").click()
    await button("Done").click()
    await page.getByText(`Saved as #${reports.length}.`, { exact: false }).waitFor()
    assert.equal(reports.at(-1).projectKey, key)
  }
  return { page, button, reports, errors, send }
}

test("the selected period drives both the chart and the exported daily revenue", async t => {
  const { page, button, errors, reports } = await demo(t)
  await page.getByRole("application").waitFor()
  await page.getByText("$48,620", { exact: true }).waitFor()
  await button("Last 30 days").click()
  await page.getByRole("menuitemradio", { name: "Last 7 days" }).click()
  await page.getByText("$16,690", { exact: true }).waitFor()
  await page.getByText("Jun 24", { exact: true }).waitFor()

  const pending = page.waitForEvent("download")
  await button("Export CSV").click()
  const download = await pending
  assert.equal(download.suggestedFilename(), "sales-7-days.csv")
  const [header, ...rows] = (await readFile(await download.path(), "utf8")).trim().split(/\r?\n/)
  assert.equal(header, "date,revenue_usd")
  assert.equal(rows.length, 7)
  assert.equal(rows[0], "2026-06-24,1910")
  assert.equal(rows.at(-1), "2026-06-30,2900")
  assert.equal(rows.reduce((sum, row) => sum + Number(row.split(",")[1]), 0), 16690)
  assert.deepEqual(reports, [])
  assert.deepEqual(errors, [])
})

test("a dashboard link selects the project before the first submission and clears the fragment", async t => {
  const { page, button, send, errors } = await demo(t, 375, `#projectKey=${project}`)
  await button("Change project").waitFor()
  assert.equal(page.url(), server.resolvedUrls.local[0])
  await send(project)
  await page.reload()
  await send(project)

  const other = "pk_" + "c".repeat(32)
  await page.goto("about:blank")
  await page.goto(server.resolvedUrls.local[0] + `#projectKey=${other}`)
  await send(other)
  assert.deepEqual(errors, [])
})

test("a malformed dashboard link cannot send feedback or change the endpoint", async t => {
  const { page, button, reports, errors } = await demo(t)
  for (const value of ["hr_read_private", `${project}&endpoint=https://other.example.test`, `${project}&projectKey=${sandbox}`]) {
    await page.goto("about:blank")
    await page.goto(server.resolvedUrls.local[0] + "#projectKey=" + value)
    await page.getByRole("heading", { name: "Invalid project link" }).waitFor()
    assert.equal(page.url(), server.resolvedUrls.local[0])
    assert.equal(await button("Give feedback").count(), 0)
    assert.equal(await page.getByText("Open HintRelay").getAttribute("href"), endpoint)
  }
  assert.deepEqual(reports, [])
  assert.deepEqual(errors, [])
})

test("the React SDK routes feedback to the selected project and shows its receipt", async t => {
  const { page, button, reports, errors, send } = await demo(t, 375)
  const dialog = page.getByRole("dialog")
  await send(sandbox)
  await button("Use my project").click()
  const field = page.getByLabel("Public project key or snippet")
  await field.fill("hr_read_not_a_project_key")
  await button("Use project").click()
  await page.getByRole("alert").waitFor()
  await field.fill(`<Feedback endpoint="https://unused.example.test" projectKey="${project}" />`)
  await button("Use project").click()
  await dialog.waitFor({ state: "hidden" })
  await page.reload()
  await button("Change project").waitFor()
  await send(project)
  await button("Change project").click()
  await button("Use demo project").click()
  await dialog.waitFor({ state: "hidden" })
  await page.reload()
  await send(sandbox)
  assert.equal(reports.length, 3)
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false)
  assert.deepEqual(errors, [])
})
