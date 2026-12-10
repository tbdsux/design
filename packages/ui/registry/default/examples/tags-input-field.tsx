import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/registry/default/ui/field"
import { TagsInput } from "@/registry/default/ui/tags-input"

export default function TagsInputField() {
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="tags-input-recipients">Recipients</FieldLabel>
      <TagsInput
        id="tags-input-recipients"
        name="recipients"
        defaultValue={["ada@example.com"]}
        placeholder="Add an email"
        aria-describedby="tags-input-recipients-description"
      />
      <FieldDescription id="tags-input-recipients-description">
        Press Enter or type a comma after each address.
      </FieldDescription>
    </Field>
  )
}
