"use client"

import * as React from "react"
import { cn } from "cn"

import { Button } from "@/registry/default/ui/button"

type Point = { x: number; y: number }

// Redraws every stroke, sizing the canvas to its box first so lines stay sharp.
function draw(canvas: HTMLCanvasElement, strokes: Point[][]) {
  const dpr = window.devicePixelRatio || 1
  const width = Math.round(canvas.clientWidth * dpr)
  const height = Math.round(canvas.clientHeight * dpr)
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width
    canvas.height = height
  }
  const ctx = canvas.getContext("2d")!
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  // The ink is the canvas's text color, so a text-* class sets it.
  ctx.strokeStyle = getComputedStyle(canvas).color
  ctx.lineWidth = 2
  ctx.lineCap = "round"
  ctx.lineJoin = "round"
  for (const stroke of strokes) {
    ctx.beginPath()
    ctx.moveTo(stroke[0].x, stroke[0].y)
    // Curves through the midpoints between samples smooth out the corners.
    for (let i = 1; i < stroke.length - 1; i++) {
      const [p, q] = [stroke[i], stroke[i + 1]]
      ctx.quadraticCurveTo(p.x, p.y, (p.x + q.x) / 2, (p.y + q.y) / 2)
    }
    const last = stroke[stroke.length - 1]
    ctx.lineTo(last.x, last.y)
    ctx.stroke()
  }
}

function SignaturePad({
  className,
  onValueChange,
  name,
  disabled,
  placeholder = "Sign here",
  "aria-label": ariaLabel = "Signature",
  ...props
}: React.ComponentProps<"div"> & {
  /** Called after each stroke and on clear with a PNG data URL, or "" when empty. */
  onValueChange?: (value: string) => void
  name?: string
  disabled?: boolean
  placeholder?: string
}) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const strokes = React.useRef<Point[][]>([])
  const [value, setValue] = React.useState("")

  function update(next: string) {
    setValue(next)
    onValueChange?.(next)
  }

  function clear() {
    strokes.current = []
    draw(canvasRef.current!, [])
    update("")
  }

  const onReset = React.useEffectEvent(clear)

  React.useEffect(() => {
    const canvas = canvasRef.current!
    const redraw = () => draw(canvas, strokes.current)
    const resize = new ResizeObserver(redraw)
    resize.observe(canvas)
    // The ink is the theme's text color, so redraw when a class or style on
    // <html>, or the system's color scheme, changes the theme.
    const theme = new MutationObserver(redraw)
    theme.observe(document.documentElement, { attributes: true })
    const scheme = matchMedia("(prefers-color-scheme: dark)")
    scheme.addEventListener("change", redraw)
    // A form reset clears the pad too, including React's after a form action.
    const form = canvas.closest("form")
    form?.addEventListener("reset", onReset)
    return () => {
      resize.disconnect()
      theme.disconnect()
      scheme.removeEventListener("change", redraw)
      form?.removeEventListener("reset", onReset)
    }
  }, [])

  function addPoints(event: React.PointerEvent<HTMLCanvasElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    // Coalesced events hold the samples between frames, for smoother fast strokes.
    const events = event.nativeEvent.getCoalescedEvents?.() ?? []
    for (const e of events.length ? events : [event]) {
      strokes.current.at(-1)!.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })
    }
    draw(event.currentTarget, strokes.current)
  }

  return (
    <div
      data-slot="signature-pad"
      data-disabled={disabled || undefined}
      className={cn(
        "relative h-40 w-full rounded-lg border border-input bg-transparent dark:bg-input/30 data-disabled:pointer-events-none data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={ariaLabel}
        className="size-full cursor-crosshair touch-none text-foreground"
        onPointerDown={(event) => {
          // Only the first finger draws, so a resting palm adds no stray lines.
          if (disabled || !event.isPrimary || event.button !== 0) return
          event.currentTarget.setPointerCapture(event.pointerId)
          strokes.current.push([])
          addPoints(event)
        }}
        onPointerMove={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId))
            addPoints(event)
        }}
        // Fires when the stroke ends, whether the pointer lifted or was cancelled.
        onLostPointerCapture={(event) =>
          update(event.currentTarget.toDataURL("image/png"))
        }
      />
      {!value && (
        <span className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-sm text-muted-foreground select-none">
          {placeholder}
        </span>
      )}
      <Button
        variant="ghost"
        size="xs"
        disabled={disabled || !value}
        className="absolute inset-e-1.5 top-1.5"
        onClick={clear}
      >
        Clear
      </Button>
      {name && (
        <input type="hidden" name={name} value={value} disabled={disabled} />
      )}
    </div>
  )
}

export { SignaturePad }
