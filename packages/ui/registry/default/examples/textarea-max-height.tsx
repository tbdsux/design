import { Label } from "@/registry/default/ui/label"
import { Textarea } from "@/registry/default/ui/textarea"

const notes = [
  "Kickoff call on Monday.",
  "Share the draft with design.",
  "Review the API changes.",
  "Update the changelog.",
  "Book the demo room.",
  "Send the release notes.",
  "Plan the retro.",
].join("\n")

export default function TextareaMaxHeight() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="textarea-notes">Notes</Label>
      <Textarea id="textarea-notes" className="max-h-32" defaultValue={notes} />
    </div>
  )
}
