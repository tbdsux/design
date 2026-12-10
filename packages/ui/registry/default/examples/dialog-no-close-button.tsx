import { Button } from "@/registry/default/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/default/ui/dialog"

const shortcuts = [
  { keys: "⌘K", action: "Open search" },
  { keys: "⌘B", action: "Toggle sidebar" },
  { keys: "⌘/", action: "Show shortcuts" },
]

export default function DialogNoCloseButton() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        Keyboard shortcuts
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Keyboard shortcuts</DialogTitle>
          <DialogDescription>
            Use these keys anywhere in the app.
          </DialogDescription>
        </DialogHeader>
        <dl className="grid gap-2">
          {shortcuts.map(({ keys, action }) => (
            <div key={keys} className="flex items-center justify-between">
              <dt className="text-muted-foreground">{action}</dt>
              <dd className="font-mono text-xs">{keys}</dd>
            </div>
          ))}
        </dl>
        <DialogFooter showCloseButton />
      </DialogContent>
    </Dialog>
  )
}
