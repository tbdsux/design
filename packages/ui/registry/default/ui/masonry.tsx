"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "cn"

type Flow = "row" | "column"
type Placement = { column: number; top: number }

// Each item goes under the shortest column, so the order reads across like text.
function fillRows(heights: number[], columns: number, gap: number) {
  const bottoms = new Array<number>(columns).fill(0)
  return heights.map((height): Placement => {
    const column = bottoms.indexOf(Math.min(...bottoms))
    const top = bottoms[column]
    bottoms[column] += height + gap
    return { column, top }
  })
}

// Items run down each column in order, like a newspaper, cut so the tallest column is as short as it can be.
function fillColumns(heights: number[], columns: number, gap: number) {
  function pack(limit: number) {
    let column = 0
    let top = 0
    return heights.map((height): Placement => {
      if (top > 0 && top + height > limit) {
        column++
        top = 0
      }
      const placement = { column, top }
      top += height + gap
      return placement
    })
  }

  let low = heights.reduce((max, height) => Math.max(max, height), 0)
  let high = Math.ceil(heights.reduce((sum, height) => sum + height + gap, 0))
  while (low < high) {
    const mid = Math.floor((low + high) / 2)
    if ((pack(mid).at(-1)?.column ?? 0) < columns) high = mid
    else low = mid + 1
  }
  return pack(low)
}

function Masonry({
  className,
  flow = "row",
  render,
  ...props
}: useRender.ComponentProps<"div"> & { flow?: Flow }) {
  const rootRef = React.useRef<HTMLElement>(null)

  // A layout effect, so a masonry mounted on the client is placed before it paints.
  React.useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return

    function layout() {
      const items = Array.from(root!.children) as HTMLElement[]
      // An item left in a column that no longer exists would add that column back to the grid.
      for (const item of items) item.style.gridArea = ""
      const style = getComputedStyle(root!)
      // The resolved track list, e.g. "200px 200px 200px", so any grid-cols-* class or breakpoint works.
      const columns = style.gridTemplateColumns.split(" ").length
      const gap = parseFloat(style.rowGap) || 0
      // offsetHeight is the layout size, so a parent's transform (a dialog zooming in) doesn't skew it.
      const heights = items.map((item) => item.offsetHeight)
      const fill = flow === "column" ? fillColumns : fillRows
      fill(heights, columns, gap).forEach(({ column, top }, index) => {
        // Every item shares row 1 and is pushed down by its margin, so the grid sizes itself to the tallest column.
        items[index].style.gridArea = `1 / ${column + 1}`
        items[index].style.marginTop = `${top}px`
      })
    }

    // Laid out a frame later: placing items resizes the root, and doing that inside the
    // observer's callback would end in a "ResizeObserver loop" error.
    let frame = 0
    const resizes = new ResizeObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(layout)
    })
    function observe() {
      resizes.disconnect()
      resizes.observe(root!)
      for (const item of root!.children) resizes.observe(item)
    }

    layout()
    observe()
    const mutations = new MutationObserver(observe)
    mutations.observe(root, { childList: true })
    return () => {
      cancelAnimationFrame(frame)
      resizes.disconnect()
      mutations.disconnect()
    }
  }, [flow])

  return useRender({
    defaultTagName: "div",
    ref: rootRef,
    props: mergeProps<"div">(
      {
        // Without JavaScript, or before it runs, the items sit in plain grid rows.
        className: cn("grid grid-cols-3 items-start gap-4", className),
      },
      props
    ),
    render,
    state: {
      slot: "masonry",
      flow,
    },
  })
}

export { Masonry }
