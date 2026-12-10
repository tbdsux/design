import type { Config } from "@shadcn/registry/internal/get-config"
import { iconLibraries } from "@shadcn/registry/internal/icons/libraries"
import { transformIcons } from "@shadcn/registry/internal/transformers/transform-icons"
import { format } from "prettier"
import { codeToHtml } from "shiki"

import { BrowserCodeBlock, CodeFrame } from "@/components/docs/code-frame"
import { IconLibrarySwitch } from "@/components/icon-library"

// Registry source names icons with IconPlaceholder. This is the code `shadcn add`
// writes for an icon library, using the CLI's own transform, tidied up.
export async function withIconLibrary(code: string, iconLibrary: string) {
  if (!code.includes("IconPlaceholder")) return code
  const opts = { filename: "", raw: code, config: { iconLibrary } as Config }
  return format(await transformIcons(code, opts), {
    parser: "typescript",
    semi: false,
    trailingComma: "es5",
  })
}

// Shows the code for the picked icon library. Only lucide, the default and what
// the server renders, is highlighted here; the others ship as plain text and
// highlight in the browser, so a page carries one highlighted copy, not five.
export async function SourceCodeBlock({ code }: { code: string }) {
  if (!code.includes("IconPlaceholder")) return <CodeBlock code={code} />

  const variants = await Promise.all(
    Object.keys(iconLibraries).map(async (iconLibrary) => {
      const variant = await withIconLibrary(code, iconLibrary)
      return [
        iconLibrary,
        iconLibrary === "lucide" ? (
          <CodeBlock key={iconLibrary} code={variant} />
        ) : (
          <BrowserCodeBlock key={iconLibrary} code={variant} />
        ),
      ]
    })
  )
  return <IconLibrarySwitch variants={Object.fromEntries(variants)} />
}

export async function CodeBlock({
  code,
  lang = "tsx",
  className,
}: {
  code: string
  lang?: string
  className?: string
}) {
  const html = await codeToHtml(code.trimEnd(), {
    lang,
    themes: { light: "github-light", dark: "github-dark" },
    defaultColor: false,
  })

  return <CodeFrame code={code.trimEnd()} html={html} className={className} />
}
