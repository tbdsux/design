import { Label } from "@/registry/default/ui/label"
import { Textarea } from "@/registry/default/ui/textarea"

export default function TextareaInvalid() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="textarea-feedback">Feedback</Label>
      <Textarea
        id="textarea-feedback"
        defaultValue="Too short"
        aria-invalid
        aria-describedby="textarea-feedback-error"
      />
      <p id="textarea-feedback-error" className="text-sm text-destructive">
        Write at least 20 characters.
      </p>
    </div>
  )
}
