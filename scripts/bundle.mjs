import { execFileSync } from "node:child_process"
import { copyFile, mkdir, readFile, rename, writeFile } from "node:fs/promises"
import { build } from "esbuild"

const output = "dist/react"
await mkdir(output, { recursive: true })
const options = { bundle: true, minify: true, format: "esm" }
await Promise.all([
  build({ ...options, entryPoints: ["packages/widget/src/embed.ts"], outfile: "dist/widget.js" }),
  build({ ...options, entryPoints: ["packages/react/src/index.tsx"], external: ["react"],
    outfile: output + "/index.js" }),
])

// One installable preview, with workspace dependencies inlined and React provided by the host.
const { name, version, peerDependencies } = JSON.parse(await readFile("packages/react/package.json"))
await writeFile(output + "/package.json", JSON.stringify({
  name, version, peerDependencies, type: "module", private: true, files: ["index.js", "index.d.ts"],
  exports: { ".": { types: "./index.d.ts", import: "./index.js" } },
}, null, 2))
await copyFile("packages/react/dist/index.d.ts", output + "/index.d.ts")
const archive = execFileSync("npm", ["pack", "--ignore-scripts", "--silent"], {
  cwd: output, encoding: "utf8",
}).trim()
await rename(output + "/" + archive, "dist/hintrelay-react.tgz")
