import { Separator } from "@/registry/default/ui/separator"

const items = [
  { title: "Settings", description: "Manage preferences" },
  { title: "Account", description: "Profile and billing" },
  { title: "Help", description: "Guides and support" },
]

export default function SeparatorMenu() {
  return (
    <div className="flex gap-4 text-sm">
      {items.map((item, index) => (
        <div key={item.title} className="flex gap-4">
          {index > 0 && <Separator orientation="vertical" />}
          <div className="flex flex-col gap-1">
            <span className="font-medium">{item.title}</span>
            <span className="text-xs text-muted-foreground">
              {item.description}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}
