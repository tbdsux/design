import { Label } from "@/registry/default/ui/label"
import { Switch } from "@/registry/default/ui/switch"

export default function SwitchInvalid() {
  return (
    <div className="flex max-w-xs items-start gap-3">
      <Switch
        id="switch-terms"
        aria-invalid
        aria-describedby="switch-terms-error"
      />
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="switch-terms">Accept terms and conditions</Label>
        <p id="switch-terms-error" className="text-sm text-destructive">
          You must accept the terms to continue.
        </p>
      </div>
    </div>
  )
}
