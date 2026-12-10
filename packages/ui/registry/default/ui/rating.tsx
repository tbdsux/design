"use client"

import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { cn } from "cn"

import { IconPlaceholder } from "@/components/icon-placeholder"

function Rating({
  className,
  max = 5,
  getItemLabel = (value) => `${value} star${value === 1 ? "" : "s"}`,
  ...props
}: RadioGroupPrimitive.Props<number> & {
  max?: number
  /** Names each star for screen readers. */
  getItemLabel?: (value: number) => string
}) {
  return (
    <RadioGroupPrimitive
      data-slot="rating"
      className={cn(
        "group/rating flex w-fit items-center data-readonly:pointer-events-none data-disabled:pointer-events-none data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      {Array.from({ length: max }, (_, index) => (
        <RatingItem
          key={index}
          value={index + 1}
          aria-label={getItemLabel(index + 1)}
        />
      ))}
    </RadioGroupPrimitive>
  )
}

// A star is filled when it, or a star after it, is checked. While the pointer is
// over the rating, the hovered star and the ones before it fill instead.
function RatingItem({ className, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      data-slot="rating-item"
      className={cn(
        "rounded-sm p-0.5 text-muted-foreground/30 transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 data-checked:text-amber-400 has-[~[data-checked]]:text-amber-400 group-hover/rating:text-muted-foreground/30! group-hover/rating:hover:text-amber-400! group-hover/rating:has-[~:hover]:text-amber-400! [&_svg]:pointer-events-none [&_svg]:fill-current [&_svg:not([class*='size-'])]:size-5",
        className
      )}
      {...props}
    >
      <IconPlaceholder
        lucide="StarIcon"
        tabler="IconStarFilled"
        hugeicons="StarIcon"
        phosphor="StarIcon"
        remixicon="RiStarFill"
        aria-hidden="true"
        strokeWidth={0}
      />
    </RadioPrimitive.Root>
  )
}

export { Rating }
