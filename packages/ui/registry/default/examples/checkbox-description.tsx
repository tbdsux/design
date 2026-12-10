import { Checkbox } from "@/registry/default/ui/checkbox"
import { Label } from "@/registry/default/ui/label"

export default function CheckboxDescription() {
  return (
    <div className="flex max-w-xs items-start gap-3">
      <Checkbox
        id="checkbox-terms"
        aria-describedby="checkbox-terms-description"
      />
      <div className="grid gap-1.5">
        <Label htmlFor="checkbox-terms">Accept terms and conditions</Label>
        <p
          id="checkbox-terms-description"
          className="text-sm text-muted-foreground"
        >
          You agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  )
}
