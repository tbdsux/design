import { Input } from "@/registry/default/ui/input"
import { Label } from "@/registry/default/ui/label"

export default function InputWithDescription() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="input-username">Username</Label>
      <Input
        id="input-username"
        placeholder="janedoe"
        aria-describedby="input-username-description"
      />
      <p
        id="input-username-description"
        className="text-sm text-muted-foreground"
      >
        This is your public display name.
      </p>
    </div>
  )
}
