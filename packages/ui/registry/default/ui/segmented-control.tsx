"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

// An item is active when a radio is checked, a toggle is pressed, or a link is the current page.
const ACTIVE =
  "[data-slot=segmented-control-item]:is([data-checked],[data-pressed],[aria-current=page])"

const segmentedControlItemVariants = cva(
  [
    "relative inline-flex shrink-0 items-center justify-center rounded-md border border-transparent px-1.75 font-medium whitespace-nowrap text-muted-foreground transition-[color,box-shadow] outline-none select-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pe-1.25 has-data-[icon=inline-start]:ps-1.25 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [[data-checked],[data-pressed],[aria-current=page]]:text-foreground",
    // Until the indicator is measured (server render, no JS), the active item paints its own pill.
    "group-not-data-indicator/segmented-control:[[data-checked],[data-pressed],[aria-current=page]]:bg-background group-not-data-indicator/segmented-control:[[data-checked],[data-pressed],[aria-current=page]]:shadow-sm dark:group-not-data-indicator/segmented-control:[[data-checked],[data-pressed],[aria-current=page]]:border-input dark:group-not-data-indicator/segmented-control:[[data-checked],[data-pressed],[aria-current=page]]:bg-input/30",
  ],
  {
    variants: {
      size: {
        sm: "h-6 gap-1 text-[0.8rem] [&_svg:not([class*='size-'])]:size-3.5",
        default: "h-7 gap-1.5 text-sm",
        lg: "h-8 gap-1.5 text-sm",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

type Size = VariantProps<typeof segmentedControlItemVariants>["size"]

const SegmentedControlContext = React.createContext<Size>("default")

function SegmentedControl({
  className,
  size = "default",
  render,
  children,
  ...props
}: useRender.ComponentProps<"div"> & { size?: Size }) {
  const rootRef = React.useRef<HTMLElement>(null)
  const indicatorRef = React.useRef<HTMLSpanElement>(null)

  React.useEffect(() => {
    const root = rootRef.current
    const indicator = indicatorRef.current
    if (!root || !indicator) return

    function update() {
      const item = root!.querySelector<HTMLElement>(ACTIVE)
      root!.toggleAttribute("data-indicator", !!item)
      indicator!.hidden = !item
      if (!item) return
      // Computed sizes ignore a parent's transform (a dialog zooming in) and, unlike
      // offset*, keep fractions, so the indicator lines up at every density.
      const { width, height } = getComputedStyle(item)
      const box = root!.getBoundingClientRect()
      const at = item.getBoundingClientRect()
      const scale = box.width / parseFloat(getComputedStyle(root!).width) || 1
      indicator!.style.width = width
      indicator!.style.height = height
      indicator!.style.transform = `translate(${(at.left - box.left) / scale - root!.clientLeft}px, ${(at.top - box.top) / scale - root!.clientTop}px)`
    }

    update()
    const mutations = new MutationObserver(update)
    mutations.observe(root, {
      subtree: true,
      childList: true,
      attributeFilter: ["data-checked", "data-pressed", "aria-current"],
    })
    const resizes = new ResizeObserver(update)
    resizes.observe(root)
    return () => {
      mutations.disconnect()
      resizes.disconnect()
    }
  }, [])

  return useRender({
    defaultTagName: "div",
    ref: rootRef,
    props: mergeProps<"div">(
      {
        className: cn(
          "group/segmented-control relative isolate inline-flex w-fit items-center rounded-lg bg-muted p-0.75",
          className
        ),
        children: (
          <SegmentedControlContext.Provider value={size}>
            {children}
            <span
              ref={indicatorRef}
              data-slot="segmented-control-indicator"
              aria-hidden
              hidden
              className="pointer-events-none absolute top-0 left-0 -z-10 rounded-md border border-transparent bg-background shadow-sm transition-[transform,width] duration-200 ease-in-out motion-reduce:transition-none dark:border-input dark:bg-input/30"
            />
          </SegmentedControlContext.Provider>
        ),
      },
      props
    ),
    render,
    state: {
      slot: "segmented-control",
      size,
    },
  })
}

function SegmentedControlItem({
  className,
  size,
  render,
  type,
  ...props
}: useRender.ComponentProps<"button"> & { size?: Size }) {
  const contextSize = React.useContext(SegmentedControlContext)

  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(
      {
        type: render ? type : (type ?? "button"),
        className: cn(
          segmentedControlItemVariants({ size: size ?? contextSize }),
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "segmented-control-item",
      size: size ?? contextSize,
    },
  })
}

export { SegmentedControl, SegmentedControlItem }
