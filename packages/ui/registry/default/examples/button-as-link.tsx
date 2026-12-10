import { buttonVariants } from "@/registry/default/ui/button"

export default function ButtonAsLink() {
  return (
    <a href="#examples" className={buttonVariants()}>
      Jump to examples
    </a>
  )
}
