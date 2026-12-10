import { Checkbox } from "@/registry/default/ui/checkbox"
import { Label } from "@/registry/default/ui/label"

export default function CheckboxDemo() {
  return (
    <div className="flex flex-col gap-3">
      <Label>
        <Checkbox defaultChecked />
        Email me about product updates
      </Label>
      <Label>
        <Checkbox />
        Email me about security alerts
      </Label>
      <Label>
        <Checkbox disabled />
        Disabled
      </Label>
    </div>
  )
}
