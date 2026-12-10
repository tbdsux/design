import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/default/ui/tabs"

export default function TabsIcons() {
  return (
    <Tabs defaultValue="preview" className="w-full max-w-sm">
      <TabsList>
        <TabsTrigger value="preview">
          <IconPlaceholder
            lucide="AppWindowIcon"
            tabler="IconAppWindow"
            hugeicons="BrowserIcon"
            phosphor="AppWindowIcon"
            remixicon="RiWindowLine"
            aria-hidden="true"
            data-icon="inline-start"
          />
          Preview
        </TabsTrigger>
        <TabsTrigger value="code">
          <IconPlaceholder
            lucide="CodeIcon"
            tabler="IconCode"
            hugeicons="CodeIcon"
            phosphor="CodeIcon"
            remixicon="RiCodeLine"
            aria-hidden="true"
            data-icon="inline-start"
          />
          Code
        </TabsTrigger>
      </TabsList>
      <TabsContent value="preview" className="text-muted-foreground">
        The rendered component.
      </TabsContent>
      <TabsContent value="code" className="text-muted-foreground">
        The source for the component.
      </TabsContent>
    </Tabs>
  )
}
