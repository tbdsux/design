import { buttonVariants } from "@/registry/default/ui/button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/registry/default/ui/hover-card"

const sides = ["left", "top", "bottom", "right"] as const

export default function HoverCardSide() {
  return (
    <div className="flex flex-wrap gap-2">
      {sides.map((side) => (
        <HoverCard key={side}>
          <HoverCardTrigger
            href="https://base-ui.com/react/components/preview-card"
            className={buttonVariants({
              variant: "outline",
              className: "capitalize",
            })}
          >
            {side}
          </HoverCardTrigger>
          <HoverCardContent side={side} className="w-48">
            Opens on the {side}.
          </HoverCardContent>
        </HoverCard>
      ))}
    </div>
  )
}
