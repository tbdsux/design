import { Button } from "@/registry/default/ui/button"
import { ButtonGroup } from "@/registry/default/ui/button-group"

export default function ButtonGroupNested() {
  return (
    <ButtonGroup aria-label="Email actions">
      <ButtonGroup>
        <Button variant="outline">Reply</Button>
        <Button variant="outline">Forward</Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline">Archive</Button>
        <Button variant="outline">Delete</Button>
      </ButtonGroup>
    </ButtonGroup>
  )
}
