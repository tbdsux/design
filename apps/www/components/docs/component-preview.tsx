import { SourceCodeBlock } from "@/components/docs/code-block"
import { readRegistryFile } from "@/lib/read-registry-file"
import { registryStyle } from "@/lib/registry"
import { cn } from "@/lib/utils"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/default/ui/tabs"

// `name` is a file in registry/<style>/examples/ without the .tsx extension.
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
  const style = registryStyle(name)
  const { default: Example } =
    style === "editor"
      ? await import(`@/registry/editor/examples/${name}`)
      : await import(`@/registry/default/examples/${name}`)
  const code = await readRegistryFile(
    source ?? `registry/${style}/examples/${name}.tsx`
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
