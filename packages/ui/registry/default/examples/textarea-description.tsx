import { Label } from "@/registry/default/ui/label"
import { Textarea } from "@/registry/default/ui/textarea"

export default function TextareaDescription() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="textarea-bio">Bio</Label>
      <Textarea
        id="textarea-bio"
        placeholder="Tell us a little about yourself."
        aria-describedby="textarea-bio-description"
      />
      <p
        id="textarea-bio-description"
        className="text-sm text-muted-foreground"
      >
        Shown on your public profile.
      </p>
    </div>
  )
}
