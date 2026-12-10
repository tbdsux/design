import { cn } from "cn"

import { Masonry } from "@/registry/default/ui/masonry"

const heights = ["h-24", "h-36", "h-20", "h-32", "h-28", "h-40", "h-24", "h-16"]

export default function MasonryFlow() {
  return (
    <Masonry flow="column" className="w-full max-w-md">
      {heights.map((height, index) => (
        <div
          key={index}
          className={cn(
            "flex items-center justify-center rounded-lg bg-muted text-sm font-medium",
            height
          )}
        >
          {index + 1}
        </div>
      ))}
    </Masonry>
  )
}
