import { Label } from "@/registry/default/ui/label"
import { Switch } from "@/registry/default/ui/switch"

export default function SwitchDemo() {
  return (
    <div className="flex flex-col gap-3">
      <Label>
        <Switch defaultChecked />
        Airplane mode
      </Label>
      <Label>
        <Switch disabled />
        Disabled
      </Label>
    </div>
  )
}
