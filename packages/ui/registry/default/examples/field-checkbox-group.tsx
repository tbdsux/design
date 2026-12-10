import { Checkbox } from "@/registry/default/ui/checkbox"
import { CheckboxGroup } from "@/registry/default/ui/checkbox-group"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldItem,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/registry/default/ui/field"

const items = [
  {
    value: "comments",
    label: "Comments",
    description: "Replies to your posts.",
  },
  {
    value: "mentions",
    label: "Mentions",
    description: "When someone tags you.",
  },
  {
    value: "digest",
    label: "Weekly digest",
    description: "A summary every Monday.",
  },
]

export default function FieldCheckboxGroup() {
  return (
    <Field name="notifications" className="max-w-xs">
      <FieldSet>
        <FieldLegend variant="label">Email me about</FieldLegend>
        <CheckboxGroup defaultValue={["mentions"]}>
          {items.map((item) => (
            <FieldItem key={item.value}>
              <Checkbox value={item.value} />
              <FieldContent>
                <FieldLabel>{item.label}</FieldLabel>
                <FieldDescription>{item.description}</FieldDescription>
              </FieldContent>
            </FieldItem>
          ))}
        </CheckboxGroup>
      </FieldSet>
    </Field>
  )
}
