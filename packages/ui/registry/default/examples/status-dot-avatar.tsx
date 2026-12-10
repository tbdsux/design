import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/registry/default/ui/avatar"
import { StatusDot } from "@/registry/default/ui/status-dot"

export default function StatusDotAvatar() {
  return (
    <Avatar size="lg">
      <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
      <AvatarFallback>CN</AvatarFallback>
      <StatusDot
        status="busy"
        className="absolute inset-e-0 bottom-0 z-10 size-3 ring-2 ring-background"
      />
    </Avatar>
  )
}
