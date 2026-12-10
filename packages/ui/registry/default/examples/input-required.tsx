import { Input } from "@/registry/default/ui/input"
import { Label } from "@/registry/default/ui/label"

export default function InputRequired() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="input-required-name">
        Full name
        <span aria-hidden="true" className="text-destructive">
          *
        </span>
      </Label>
      <Input id="input-required-name" autoComplete="name" required />
    </div>
  )
}
