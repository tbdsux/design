import { Label } from "@/registry/default/ui/label"
import { Textarea } from "@/registry/default/ui/textarea"

export default function TextareaDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <div className="grid gap-2">
        <Label htmlFor="textarea-message">Message</Label>
        <Textarea id="textarea-message" placeholder="Type your message here." />
      </div>
      <Textarea placeholder="Disabled" disabled />
      <Textarea placeholder="Invalid" aria-invalid />
    </div>
  )
}
