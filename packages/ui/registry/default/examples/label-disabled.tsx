import { Input } from "@/registry/default/ui/input"
import { Label } from "@/registry/default/ui/label"

export default function LabelDisabled() {
  return (
    <div data-disabled="true" className="group grid w-full max-w-xs gap-2">
      <Label htmlFor="label-disabled-username">Username</Label>
      <Input id="label-disabled-username" defaultValue="janedoe" disabled />
    </div>
  )
}
