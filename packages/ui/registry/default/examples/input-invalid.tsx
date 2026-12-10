import { Input } from "@/registry/default/ui/input"
import { Label } from "@/registry/default/ui/label"

export default function InputInvalid() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="input-invalid-email">Email</Label>
      <Input
        id="input-invalid-email"
        type="email"
        defaultValue="jane@"
        aria-invalid
        aria-describedby="input-invalid-email-error"
      />
      <p id="input-invalid-email-error" className="text-sm text-destructive">
        Enter a valid email address.
      </p>
    </div>
  )
}
