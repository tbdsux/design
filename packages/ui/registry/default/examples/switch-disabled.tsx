import { Label } from "@/registry/default/ui/label"
import { Switch } from "@/registry/default/ui/switch"

export default function SwitchDisabled() {
  return (
    <div className="flex items-center gap-2">
      <Switch id="switch-disabled" disabled defaultChecked />
      <Label htmlFor="switch-disabled">Sync over cellular</Label>
    </div>
  )
}
