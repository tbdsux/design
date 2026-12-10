import { Checkbox } from "@/registry/default/ui/checkbox"
import { CheckboxGroup } from "@/registry/default/ui/checkbox-group"
import { FieldLegend, FieldSet } from "@/registry/default/ui/field"
import { Label } from "@/registry/default/ui/label"

export default function CheckboxGroupDisabled() {
  return (
    <FieldSet>
      <FieldLegend variant="label">Sync</FieldLegend>
      <CheckboxGroup defaultValue={["photos"]} disabled>
        <Label className="font-normal">
          <Checkbox value="photos" />
          Photos
        </Label>
        <Label className="font-normal">
          <Checkbox value="contacts" />
          Contacts
        </Label>
      </CheckboxGroup>
    </FieldSet>
  )
}
