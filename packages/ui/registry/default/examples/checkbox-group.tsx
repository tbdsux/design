import { Checkbox } from "@/registry/default/ui/checkbox"
import { Label } from "@/registry/default/ui/label"

export default function CheckboxGroup() {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-3 text-sm font-medium">Show these items</legend>
      <Label className="font-normal">
        <Checkbox name="sidebar" value="recents" defaultChecked />
        Recents
      </Label>
      <Label className="font-normal">
        <Checkbox name="sidebar" value="home" defaultChecked />
        Home
      </Label>
      <Label className="font-normal">
        <Checkbox name="sidebar" value="downloads" />
        Downloads
      </Label>
    </fieldset>
  )
}
