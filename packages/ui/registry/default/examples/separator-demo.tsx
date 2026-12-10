import { Separator } from "@/registry/default/ui/separator"

export default function SeparatorDemo() {
  return (
    <div className="w-full max-w-xs text-sm">
      <div className="font-medium">Base UI</div>
      <div className="text-muted-foreground">Unstyled, accessible primitives.</div>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4">
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Source</span>
        <Separator orientation="vertical" />
        <span>Blog</span>
      </div>
    </div>
  )
}
