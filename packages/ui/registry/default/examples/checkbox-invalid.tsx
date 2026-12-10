import { Checkbox } from "@/registry/default/ui/checkbox"
import { Label } from "@/registry/default/ui/label"

export default function CheckboxInvalid() {
  return (
    <div className="flex max-w-xs items-start gap-3">
      <Checkbox
        id="checkbox-invalid"
        aria-invalid
        aria-describedby="checkbox-invalid-error"
      />
      <div className="grid gap-1.5">
        <Label htmlFor="checkbox-invalid">Accept terms and conditions</Label>
        <p id="checkbox-invalid-error" className="text-sm text-destructive">
          You must accept the terms to continue.
        </p>
      </div>
    </div>
  )
}
