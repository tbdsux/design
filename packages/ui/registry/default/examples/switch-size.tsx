import { Label } from "@/registry/default/ui/label"
import { Switch } from "@/registry/default/ui/switch"

export default function SwitchSize() {
  return (
    <div className="flex flex-col gap-3">
      <Label>
        <Switch size="sm" />
        Small
      </Label>
      <Label>
        <Switch />
        Default
      </Label>
    </div>
  )
}
