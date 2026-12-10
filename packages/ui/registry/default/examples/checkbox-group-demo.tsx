import { Checkbox } from "@/registry/default/ui/checkbox"
import { CheckboxGroup } from "@/registry/default/ui/checkbox-group"
import { FieldLegend, FieldSet } from "@/registry/default/ui/field"
import { Label } from "@/registry/default/ui/label"

export default function CheckboxGroupDemo() {
  return (
    <FieldSet>
      <FieldLegend variant="label">Notify me about</FieldLegend>
      <CheckboxGroup defaultValue={["mentions", "replies"]}>
        <Label className="font-normal">
          <Checkbox name="notify" value="mentions" />
          Mentions
        </Label>
        <Label className="font-normal">
          <Checkbox name="notify" value="replies" />
          Replies to my comments
        </Label>
        <Label className="font-normal">
          <Checkbox name="notify" value="releases" />
          New releases
        </Label>
      </CheckboxGroup>
    </FieldSet>
  )
}
