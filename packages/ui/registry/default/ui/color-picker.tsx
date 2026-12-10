"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"
import { cn } from "cn"

import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/default/ui/input-group"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/default/ui/popover"

const ColorPickerContext = React.createContext<{
  value: string
  setValue: (value: string) => void
  name?: string
  disabled?: boolean
  // The swatches' values, or null before they mount.
  swatches: string[] | null
  register: (swatch: string) => () => void
}>({
  value: "",
  setValue: () => {},
  swatches: null,
  register: () => () => {},
})

const subscribeNever = () => () => {}

const swatchClassName =
  "relative flex size-7 shrink-0 items-center justify-center rounded-full inset-ring inset-ring-foreground/10 outline-2 outline-offset-2 outline-transparent transition-[outline-color] focus-visible:ring-3 focus-visible:ring-ring/50 data-checked:outline-foreground"

function ColorPicker({
  className,
  value,
  defaultValue = "",
  onValueChange,
  name,
  disabled,
  ...props
}: Omit<
  RadioGroupPrimitive.Props<string>,
  "value" | "defaultValue" | "onValueChange"
> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue)
  const current = value ?? uncontrolled

  function setValue(next: string) {
    if (value === undefined) setUncontrolled(next)
    onValueChange?.(next)
  }

  const [swatches, setSwatches] = React.useState<string[]>([])
  const register = React.useCallback((swatch: string) => {
    setSwatches((list) => [...list, swatch])
    return () =>
      setSwatches((list) => list.filter((_, i) => i !== list.indexOf(swatch)))
  }, [])
  // Swatches register in effects, so the server and hydration can't know them yet.
  const mounted = React.useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false
  )

  return (
    <ColorPickerContext
      value={{
        value: current,
        setValue,
        name,
        disabled,
        swatches: mounted ? swatches : null,
        register,
      }}
    >
      <RadioGroupPrimitive
        data-slot="color-picker"
        name={name}
        disabled={disabled}
        value={current}
        onValueChange={setValue}
        className={cn("flex flex-wrap items-center gap-2.5", className)}
        {...props}
      />
    </ColorPickerContext>
  )
}

function ColorPickerSwatch({
  className,
  value,
  style,
  ...props
}: RadioPrimitive.Root.Props & {
  /** Any CSS color. Give the swatch an aria-label that names it, such as "Red". */
  value: string
}) {
  const { register } = React.useContext(ColorPickerContext)
  React.useLayoutEffect(() => register(value), [register, value])

  return (
    <RadioPrimitive.Root
      data-slot="color-picker-swatch"
      value={value}
      className={cn(swatchClassName, className)}
      style={{ backgroundColor: value, ...style }}
      {...props}
    />
  )
}

type Hsv = { h: number; s: number; v: number }

const clamp = (n: number) => Math.min(1, Math.max(0, n))

function hsvToHex({ h, s, v }: Hsv) {
  const channel = (n: number) => {
    const k = (n + h / 60) % 6
    const c = v - v * s * Math.max(0, Math.min(k, 4 - k, 1))
    return Math.round(c * 255)
      .toString(16)
      .padStart(2, "0")
  }
  return `#${channel(5)}${channel(3)}${channel(1)}`
}

// Reads "#rgb" or "#rrggbb", with or without the "#". Anything else gives null.
function hexToHsv(hex: string): Hsv | null {
  const match = hex.trim().match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i)
  if (!match) return null
  const full = match[1].length === 3 ? match[1].replace(/./g, "$&$&") : match[1]
  const [r, g, b] = [0, 2, 4].map(
    (i) => parseInt(full.slice(i, i + 2), 16) / 255
  )
  const max = Math.max(r, g, b)
  const d = max - Math.min(r, g, b)
  const h =
    d === 0
      ? 0
      : max === r
        ? ((g - b) / d + 6) % 6
        : max === g
          ? (b - r) / d + 2
          : (r - g) / d + 4
  return { h: h * 60, s: max ? d / max : 0, v: max }
}

const hueGradient =
  "linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)"

const thumbClassName =
  "pointer-events-none size-4 rounded-full border-2 border-white shadow-md ring-1 ring-black/20"

// A swatch that opens a popover to pick any color. It shows the value when no other
// swatch has it, e.g. a controlled one, or else the last color picked there.
function ColorPickerInput({
  className,
  style,
  "aria-label": ariaLabel = "Custom color",
  ...props
}: React.ComponentProps<"button">) {
  const { value, setValue, name, disabled, swatches } =
    React.useContext(ColorPickerContext)
  const [hsv, setHsv] = React.useState<Hsv>({ h: 0, s: 1, v: 1 })
  const [picked, setPicked] = React.useState(false)
  const [draft, setDraft] = React.useState<string | null>(null)
  const hex = hsvToHex(hsv)
  // Checked exactly when no swatch radio is, so the form gets one value.
  const checked =
    swatches !== null && !swatches.includes(value) && hexToHsv(value) !== null
  const color = checked ? value : picked ? hex : null

  function update(next: Hsv) {
    setHsv(next)
    setPicked(true)
    setValue(hsvToHex(next))
  }

  function pickAt(event: React.PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    update({
      h: hsv.h,
      s: clamp((event.clientX - rect.left) / rect.width),
      v: 1 - clamp((event.clientY - rect.top) / rect.height),
    })
  }

  return (
    <Popover
      onOpenChange={(open) => {
        // Start from the current color, so it can be tweaked. Re-reading the color
        // the picker already shows would lose the hue of a gray.
        const seed = open && value.toLowerCase() !== hex && hexToHsv(value)
        if (seed) setHsv(seed)
      }}
    >
      <PopoverTrigger
        data-slot="color-picker-input"
        data-checked={checked || undefined}
        disabled={disabled}
        aria-label={ariaLabel}
        className={cn(swatchClassName, "cursor-pointer", className)}
        style={{
          background: color
            ? color
            : "conic-gradient(#f87171, #facc15, #4ade80, #22d3ee, #818cf8, #e879f9, #f87171)",
          ...style,
        }}
        {...props}
      >
        {!color && (
          <IconPlaceholder
            lucide="PlusIcon"
            tabler="IconPlus"
            hugeicons="PlusSignIcon"
            phosphor="PlusIcon"
            remixicon="RiAddLine"
            aria-hidden="true"
            className="size-4 text-white drop-shadow-sm"
          />
        )}
      </PopoverTrigger>
      {/* No swatch radio is checked then, so this input sends the value. */}
      {checked && name && (
        <input type="hidden" name={name} value={value} disabled={disabled} />
      )}
      <PopoverContent
        aria-label={ariaLabel}
        className="w-60 gap-3 p-3"
        // React events bubble out of the portal, so the radio group would take the arrow keys.
        onKeyDown={(event) => event.stopPropagation()}
      >
        <div
          role="slider"
          tabIndex={0}
          aria-label="Saturation and brightness"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(hsv.s * 100)}
          aria-valuetext={`Saturation ${Math.round(hsv.s * 100)}%, brightness ${Math.round(hsv.v * 100)}%`}
          className="relative h-36 touch-none rounded-md inset-ring inset-ring-foreground/10 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          style={{
            background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent), hsl(${hsv.h} 100% 50%)`,
          }}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            pickAt(event)
          }}
          onPointerMove={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId))
              pickAt(event)
          }}
          onKeyDown={(event) => {
            // Left and right change saturation, up and down change brightness.
            const step = event.shiftKey ? 0.1 : 0.01
            const [ds, dv] = {
              ArrowLeft: [-step, 0],
              ArrowRight: [step, 0],
              ArrowUp: [0, step],
              ArrowDown: [0, -step],
            }[event.key] ?? [0, 0]
            if (!ds && !dv) return
            event.preventDefault()
            update({ h: hsv.h, s: clamp(hsv.s + ds), v: clamp(hsv.v + dv) })
          }}
        >
          <div
            className={cn(
              thumbClassName,
              "absolute -translate-x-1/2 -translate-y-1/2"
            )}
            style={{
              left: `${hsv.s * 100}%`,
              top: `${(1 - hsv.v) * 100}%`,
              backgroundColor: hex,
            }}
          />
        </div>
        <SliderPrimitive.Root
          value={hsv.h}
          min={0}
          max={360}
          thumbAlignment="edge"
          onValueChange={(h) => update({ ...hsv, h: h as number })}
        >
          <SliderPrimitive.Control className="relative flex h-3 w-full touch-none items-center select-none">
            <SliderPrimitive.Track
              className="h-3 w-full rounded-full inset-ring inset-ring-foreground/10"
              style={{ background: hueGradient }}
            />
            <SliderPrimitive.Thumb
              aria-label="Hue"
              className={cn(
                thumbClassName,
                "has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
              )}
              style={{ backgroundColor: `hsl(${hsv.h} 100% 50%)` }}
            />
          </SliderPrimitive.Control>
        </SliderPrimitive.Root>
        <InputGroup>
          <InputGroupAddon>
            <span
              className="size-4 rounded-full inset-ring inset-ring-foreground/10"
              style={{ backgroundColor: hex }}
            />
          </InputGroupAddon>
          <InputGroupInput
            aria-label="Hex color"
            spellCheck={false}
            autoComplete="off"
            maxLength={7}
            value={draft ?? hex}
            className="uppercase"
            onChange={(event) => {
              setDraft(event.target.value)
              const next = hexToHsv(event.target.value)
              if (next) update(next)
            }}
            onBlur={() => setDraft(null)}
          />
        </InputGroup>
      </PopoverContent>
    </Popover>
  )
}

export { ColorPicker, ColorPickerSwatch, ColorPickerInput }
