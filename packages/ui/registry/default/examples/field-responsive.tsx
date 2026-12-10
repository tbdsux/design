import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/registry/default/ui/field"
import { Input } from "@/registry/default/ui/input"
import { Switch } from "@/registry/default/ui/switch"
import { Textarea } from "@/registry/default/ui/textarea"

export default function FieldResponsive() {
  return (
    <FieldGroup className="max-w-2xl">
      <Field orientation="responsive">
        <FieldContent>
          <FieldLabel>Display name</FieldLabel>
          <FieldDescription>Shown next to your comments.</FieldDescription>
        </FieldContent>
        <Input placeholder="Ada" className="@md/field-group:min-w-64" />
      </Field>
      <Field orientation="responsive">
        <FieldContent>
          <FieldLabel>About</FieldLabel>
          <FieldDescription>
            A sentence or two for your profile.
          </FieldDescription>
        </FieldContent>
        <Textarea className="@md/field-group:min-w-64" />
      </Field>
      <Field orientation="responsive">
        <FieldContent>
          <FieldLabel>Show email</FieldLabel>
          <FieldDescription>
            Let other members see your address.
          </FieldDescription>
        </FieldContent>
        <Switch />
      </Field>
    </FieldGroup>
  )
}
