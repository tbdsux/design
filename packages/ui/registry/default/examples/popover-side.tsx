import { Button } from "@/registry/default/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/default/ui/popover"

const sides = ["top", "right", "bottom", "left"] as const

export default function PopoverSide() {
  return (
    <div className="flex flex-wrap gap-2">
      {sides.map((side) => (
        <Popover key={side}>
          <PopoverTrigger
            render={<Button variant="outline" className="capitalize" />}
          >
            {side}
          </PopoverTrigger>
          <PopoverContent side={side} className="w-40">
            Opens on the {side}.
          </PopoverContent>
        </Popover>
      ))}
    </div>
  )
}
