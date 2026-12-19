import { readFile } from "node:fs/promises"
import path from "node:path"
import { ArrowUpRightIcon } from "lucide-react"

import { withIconLibrary } from "@/components/docs/code-block"
import { CopyButton } from "@/components/docs/copy-button"
import { registryName, type RegistryItem } from "@/lib/registry"
import { badgeVariants } from "@/registry/default/ui/badge"

const previewTag = /<ComponentPreview name="([^"]+)" \/>/g
const builtOn =
  /built on the \[Base UI [^\]]*\]\((https:\/\/base-ui\.com\/react\/components\/[a-z-]+)\)/

// Copied code uses lucide, the default icon library.
async function fence(file: string) {
  // The literal "registry" segment keeps Next from tracing the whole project.
  const code = await readFile(
    path.join(
      process.cwd(),
      "../../packages/ui/registry",
      path.relative("registry", file)
    ),
    "utf8"
  )
  return "```tsx\n" + (await withIconLibrary(code, "lucide")).trimEnd() + "\n```"
}

// The page title, a button that copies the whole page as markdown, and, for
// components built on Base UI, a link to its API reference.
export async function PageHeader({
  title,
  description,
  doc,
  item,
  demo,
}: {
  title: string
  description: string
  // A file in content/, e.g. components/button.mdx. It may not exist.
  doc?: string
  // Adds its install command.
  item?: RegistryItem
  // The file whose code the page's top preview shows.
  demo?: string
}) {
  const mdx = doc
    ? await readFile(path.join(process.cwd(), "content", doc), "utf8").catch(
        () => ""
      )
    : ""
  const api = mdx.match(builtOn)?.[1]

  // Previews become their example's code, so the copy is plain markdown.
  const codes = await Promise.all(
    [...mdx.matchAll(previewTag)].map(([, name]) =>
      fence(`registry/default/examples/${name}.tsx`)
    )
  )
  let i = 0
  const preview =
    item?.meta?.preview &&
    "Preview: built on a Base UI preview component, so its API may change before it's stable."
  const markdown = [
    `# ${title}`,
    description,
    preview && `> ${preview}`,
    demo && (await fence(demo)),
    item &&
      `## Installation\n\n\`\`\`bash\nnpx shadcn@latest add @${registryName}/${item.name}\n\`\`\``,
    mdx.replace(previewTag, () => codes[i++]).trim(),
  ]
    .filter(Boolean)
    .join("\n\n")

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-start justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
        <CopyButton value={markdown + "\n"} label="Copy Markdown" className="mt-1" />
      </div>
      <p className="text-muted-foreground">{description}</p>
      {(api || preview) && (
        <div className="mt-2 flex flex-wrap gap-2">
          {preview && (
            <span className={badgeVariants({ tone: "warning" })}>
              Preview
            </span>
          )}
          {api && (
            <a
              href={`${api}#api-reference`}
              target="_blank"
              rel="noreferrer"
              className={badgeVariants({ variant: "secondary" })}
            >
              API Reference
              <ArrowUpRightIcon />
            </a>
          )}
        </div>
      )}
      {preview && (
        <p className="text-sm text-muted-foreground">
          Built on a Base UI preview component, so its API may change before
          it&apos;s stable.
        </p>
      )}
    </div>
  )
}
