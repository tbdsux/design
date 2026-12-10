// Builds every component package's registry.json into the docs site's public/r, where
// the @tbdh-design registry is served. Each `shadcn build` rewrites public/r/registry.json
// with only its own items, so the index is merged here afterwards.
import { execFileSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"

const out = path.resolve("apps/www/public/r")
let index

// Start empty, so items renamed or removed since the last build don't linger.
fs.rmSync(out, { recursive: true, force: true })

for (const file of fs.globSync("packages/*/registry.json").sort()) {
  execFileSync("pnpm", ["exec", "shadcn", "build", "--output", out], {
    cwd: path.dirname(file),
    stdio: "inherit",
  })
  const built = JSON.parse(
    fs.readFileSync(path.join(out, "registry.json"), "utf8")
  )
  if (!index) index = built
  else {
    const taken = new Set(index.items.map((item) => item.name))
    const clash = built.items.find((item) => taken.has(item.name))
    if (clash)
      throw new Error(`${file}: "${clash.name}" is already in another package`)
    index.items.push(...built.items)
  }
}

fs.writeFileSync(
  path.join(out, "registry.json"),
  JSON.stringify(index, null, 2)
)
