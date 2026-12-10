import { buttonVariants } from "@/registry/default/ui/button"
import { ButtonGroup } from "@/registry/default/ui/button-group"

export default function ButtonGroupLink() {
  return (
    <ButtonGroup aria-label="Resources">
      <a
        href="#examples"
        data-slot="button"
        className={buttonVariants({ variant: "outline" })}
      >
        Examples
      </a>
      <a
        href="#api-reference"
        data-slot="button"
        className={buttonVariants({ variant: "outline" })}
      >
        API Reference
      </a>
    </ButtonGroup>
  )
}
