import { readFile } from "node:fs/promises"
import path from "node:path"
import GithubSlugger from "github-slugger"

import { allPages } from "@/lib/docs"

// Built once at build time; the search dialog fetches it when first opened.
export const dynamic = "force-static"

// MDX to searchable prose: imports and block JSX (one-line <ComponentPreview />) go,
// link and inline-code text stays.
function plain(markdown: string) {
  return markdown
    .replace(/^\s*(import |export |<[A-Z]).*$/gm, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s*\|?[\s:|-]+\|?\s*$/gm, " ")
    .replace(/[`*|\\]|^\s*(>|[-*] |\d+\. )/gm, " ")
    .replace(/\s+/g, " ")
    .trim()
}

export async function GET() {
  const index = await Promise.all(
    allPages.map(async ({ doc, description, ...page }) => {
      const markdown = doc
        ? // Static route: read only at build, so nothing needs tracing.
          (
            await readFile(
              /*turbopackIgnore: true*/ path.join(
                process.cwd(),
                "content",
                doc
              ),
              "utf8"
            ).catch(() => "")
          ).replace(/^```[\s\S]*?^```/gm, " ")
        : ""
      // Split at ## and ### headings; ids match what rehype-slug gives the page.
      const [intro, ...parts] = markdown.split(/^#{2,3} /m)
      const slugger = new GithubSlugger()
      return [
        { ...page, text: `${description} ${plain(intro)}` },
        ...parts.map((part) => {
          const [line, ...body] = part.split("\n")
          const heading = plain(line)
          return {
            ...page,
            heading,
            href: `${page.href}#${slugger.slug(heading)}`,
            text: plain(body.join("\n")),
          }
        }),
      ]
    })
  )
  return Response.json(index.flat())
}
