import { readFile } from "node:fs/promises"
import path from "node:path"

import { SourceCodeBlock } from "@/components/docs/code-block"
import { cn } from "@/lib/utils"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/default/ui/tabs"

// `name` is a file in registry/default/examples/ without the .tsx extension.
// `source` shows another file in the Code tab, e.g. a block the demo only wraps.
export async function ComponentPreview({
  name,
  source,
  className,
}: {
  name: string
  source?: string
  className?: string
}) {
  const { default: Example } = await import(
    `@/registry/default/examples/${name}`
  )
  const file = source ?? `registry/default/examples/${name}.tsx`
  // The literal "registry" segment keeps Next from tracing the whole project.
  const code = await readFile(
    path.join(
      process.cwd(),
      "../../packages/ui/registry",
      path.relative("registry", file)
    ),
    "utf8"
  )

  return (
    <Tabs defaultValue="preview" className="my-6">
      <TabsList>
        <TabsTrigger value="preview">Preview</TabsTrigger>
        <TabsTrigger value="code">Code</TabsTrigger>
      </TabsList>
      <TabsContent
        value="preview"
        className={cn(
          "flex min-h-72 items-center justify-center rounded-xl border p-10",
          className
        )}
      >
        <Example />
      </TabsContent>
      <TabsContent value="code">
        <SourceCodeBlock code={code} />
      </TabsContent>
    </Tabs>
  )
}
