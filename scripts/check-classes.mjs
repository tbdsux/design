// Lists Tailwind classes that have a canonical, token-based form: the same check as
// the Tailwind editor extension. Exits 1 if any are found.
//
// Don't apply radius suggestions blindly. Tailwind resolves --radius from its default
// theme (0.25rem), not our :root value (0.625rem), so it suggests e.g.
// rounded-[4px] -> rounded-lg, but rounded-lg is 10px here. Map radii onto the
// --radius-* scale in apps/www/app/globals.css instead.
import fs from "node:fs"
import { __unstable__loadDesignSystem } from "@tailwindcss/node"

const css = fs.readFileSync("apps/www/app/globals.css", "utf8")
const ds = await __unstable__loadDesignSystem(css, { base: `${process.cwd()}/apps/www` })
const files = fs.globSync(["apps/*/{app,components}/**/*.tsx", "packages/*/{registry,components}/**/*.{ts,tsx}"], {
  // Copied as-is from the Bklit and EvilCharts registries, same as in eslint.config.mjs.
  exclude: [
    "packages/ui/components/charts/**",
    "packages/ui/components/evilcharts/**",
    "packages/ui/components/shimmering-text.tsx",
  ],
})

let found = 0
for (const file of files) {
  const seen = new Set()
  // shortcut: only reads double-quoted strings, which is how shadcn writes classes
  for (const [, str] of fs.readFileSync(file, "utf8").matchAll(/"([^"\n]*)"/g)) {
    for (const cls of str.split(/\s+/)) {
      if (!cls || seen.has(cls)) continue
      seen.add(cls)
      if (!ds.candidatesToCss([cls])[0]) continue // not a Tailwind class
      const [canonical] = ds.canonicalizeCandidates([cls], { rem: 16 })
      if (canonical !== cls) {
        found++
        console.log(`${file}: ${cls} -> ${canonical}`)
      }
    }
  }
}

console.log(`${found} non-canonical class${found === 1 ? "" : "es"} in ${files.length} files`)
process.exit(found ? 1 : 0)
