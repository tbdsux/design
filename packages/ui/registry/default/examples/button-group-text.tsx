import { Button } from "@/registry/default/ui/button"
import {
  ButtonGroup,
  ButtonGroupText,
} from "@/registry/default/ui/button-group"
import { Input } from "@/registry/default/ui/input"

export default function ButtonGroupTextExample() {
  return (
    <ButtonGroup className="w-full max-w-sm">
      <ButtonGroupText>https://</ButtonGroupText>
      <Input placeholder="example.com" aria-label="Website" />
      <Button variant="outline">Save</Button>
    </ButtonGroup>
  )
}
