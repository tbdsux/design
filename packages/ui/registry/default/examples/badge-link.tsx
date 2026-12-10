import { Badge } from "@/registry/default/ui/badge"

export default function BadgeLink() {
  return (
    <Badge variant="link" render={<a href="#examples" />}>
      Link
    </Badge>
  )
}
