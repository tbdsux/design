"use client"

import * as React from "react"
import { PaletteIcon } from "lucide-react"
import { useTheme } from "next-themes"

import { CopyButton } from "@/components/docs/copy-button"
import { IconLibraryPicker } from "@/components/icon-library"
import { theme } from "@/lib/registry"
import { cn } from "@/lib/utils"
import { Button } from "@/registry/default/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/default/ui/dialog"
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/default/ui/popover"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/default/ui/toggle-group"

// The grays get this hue, and their chroma times this scale. The theme's own sit at hue 260.
const bases = {
  neutral: { label: "Neutral", hue: 0, chroma: 0 },
  slate: { label: "Slate", hue: 260, chroma: 1 },
  zinc: { label: "Zinc", hue: 285, chroma: 0.6 },
  stone: { label: "Stone", hue: 60, chroma: 1 },
  mauve: { label: "Mauve", hue: 320, chroma: 1 },
  olive: { label: "Olive", hue: 120, chroma: 1 },
}

// Tailwind's 600 shade in light mode and 500 in dark mode, as [L, C, H]. Rose
// takes 700 in light mode and violet 400 in dark mode, where neither text color
// reached 4.5:1 on the usual shade.
type Lch = [number, number, number]
const colors: Record<string, { label: string; light?: Lch; dark?: Lch }> = {
  default: { label: "Default" },
  blue: {
    label: "Blue",
    light: [0.546, 0.245, 262.881],
    dark: [0.623, 0.214, 259.815],
  },
  violet: {
    label: "Violet",
    light: [0.541, 0.281, 293.009],
    dark: [0.702, 0.183, 293.541],
  },
  emerald: {
    label: "Emerald",
    light: [0.596, 0.145, 163.225],
    dark: [0.696, 0.17, 162.48],
  },
  orange: {
    label: "Orange",
    light: [0.646, 0.222, 41.116],
    dark: [0.705, 0.213, 47.604],
  },
  rose: {
    label: "Rose",
    light: [0.514, 0.222, 16.935],
    dark: [0.645, 0.246, 16.439],
  },
}

const radii = ["0rem", "0.3rem", "0.5rem", "0.625rem", "0.75rem", "1rem"]
const densities = ["compact", "default", "comfortable"]
const cursors = ["default", "pointer"]

// Chart series keep the theme's lightness steps, with chroma eased off at the ends to stay in gamut.
const chartSteps = [
  [0.87, 0.4],
  [0.556, 1],
  [0.439, 0.9],
  [0.371, 0.75],
  [0.269, 0.55],
]

type Config = {
  base: string
  color: string
  radius: string
  density: string
  cursor: string
}
const defaults: Config = {
  base: "slate",
  color: "default",
  radius: "0.625rem",
  density: "default",
  cursor: "default",
}
const choices: Record<keyof Config, string[]> = {
  base: Object.keys(bases),
  color: Object.keys(colors),
  radius: radii,
  density: densities,
  cursor: cursors,
}

const configKey = "theme-config"
// components/head.tsx reads this before first paint, so a reload doesn't flash the default theme.
const cssKey = "theme-css"

function load(): Config {
  if (typeof window === "undefined") return defaults
  try {
    const saved = JSON.parse(localStorage.getItem(configKey) ?? "{}")
    const pick = (key: keyof Config) =>
      choices[key].includes(saved[key]) ? saved[key] : defaults[key]
    return {
      base: pick("base"),
      color: pick("color"),
      radius: pick("radius"),
      density: pick("density"),
      cursor: pick("cursor"),
    }
  } catch {
    return defaults
  }
}

function themeVars(config: Config) {
  const { hue, chroma } = bases[config.base as keyof typeof bases]
  const retint = (vars: Record<string, string> = {}): Record<string, string> =>
    Object.fromEntries(
      Object.entries(vars).map(([name, value]) => [
        name,
        value.replace(
          /oklch\(([\d.]+) ([\d.]+) 260\b/,
          (_, l, c) => `oklch(${l} ${+(c * chroma).toFixed(3)} ${hue}`
        ),
      ])
    )
  const light: Record<string, string> = {
    ...retint(theme.cssVars?.light),
    radius: config.radius,
  }
  const dark = retint(theme.cssVars?.dark)

  if (config.density !== "default") {
    light.spacing =
      theme.css!["@layer base"][`[data-density=${config.density}]`]["--spacing"]
  }

  // Read by the button cursor rule in the theme's base layer, which falls back to the arrow.
  if (config.cursor !== "default") light["button-cursor"] = config.cursor

  const color = colors[config.color]
  if (color.light && color.dark) {
    // Near-white text on darker colors, the theme's near-black on lighter ones.
    // 0.59 puts emerald 600 (0.596) on near-black, the side that passes 4.5:1;
    // check both text colors' contrast when adding a color.
    const [nearBlack, nearWhite] = [light.primary, light["primary-foreground"]]
    for (const [vars, [l, c, h]] of [
      [light, color.light],
      [dark, color.dark],
    ] as const) {
      const primary = `oklch(${l} ${c} ${h})`
      const foreground = l > 0.59 ? nearBlack : nearWhite
      Object.assign(vars, {
        primary,
        "primary-foreground": foreground,
        ring: primary,
        "sidebar-primary": primary,
        "sidebar-primary-foreground": foreground,
        "sidebar-ring": primary,
        ...Object.fromEntries(
          chartSteps.map(([sl, sc], i) => [
            `chart-${i + 1}`,
            `oklch(${sl} ${+(c * sc).toFixed(3)} ${h})`,
          ])
        ),
      })
    }
  }

  return { light, dark }
}

function themeCss(config: Config, root = ":root", darkRoot = ".dark") {
  const block = (selector: string, vars: Record<string, string>) =>
    `${selector} {\n${Object.entries(vars)
      .map(([name, value]) => `  --${name}: ${value};`)
      .join("\n")}\n}`
  const { light, dark } = themeVars(config)
  return `${block(root, light)}\n\n${block(darkRoot, dark)}\n`
}

function applyCss(css: string) {
  let style = document.getElementById("theme-customizer")
  if (!style) {
    style = document.createElement("style")
    style.id = "theme-customizer"
    document.head.append(style)
  }
  style.textContent = css
}

export function ThemeCustomizer() {
  const [config, setConfig] = React.useState(load)
  const [open, setOpen] = React.useState(false)
  const [cssOpen, setCssOpen] = React.useState(false)
  const { theme: mode, setTheme } = useTheme()
  const isDefault = JSON.stringify(config) === JSON.stringify(defaults)

  React.useEffect(() => {
    // `html` raises specificity over theme.css, so the order of stylesheets in <head> doesn't matter.
    const css = isDefault ? "" : themeCss(config, "html:root", "html.dark")
    applyCss(css)
    // Blocked storage only means the theme isn't kept across reloads.
    try {
      localStorage.setItem(configKey, JSON.stringify(config))
      if (css) localStorage.setItem(cssKey, css)
      else localStorage.removeItem(cssKey)
    } catch {}
  }, [config, isDefault])

  const set = (key: keyof Config) => (value: string) =>
    setConfig({ ...config, [key]: value })
  const css = themeCss(config)

  return (
    <>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              size="icon-lg"
              className="fixed right-6 bottom-6 z-40 rounded-full shadow-lg"
              aria-label="Customize theme"
            />
          }
        >
          <PaletteIcon />
        </PopoverTrigger>
        <PopoverContent
          side="top"
          align="end"
          sideOffset={8}
          className="max-h-(--available-height) w-80 gap-4 overflow-y-auto p-4"
        >
          <div className="flex items-center justify-between">
            <PopoverTitle>Customize</PopoverTitle>
            <Button
              variant="ghost"
              size="xs"
              disabled={isDefault}
              onClick={() => setConfig(defaults)}
            >
              Reset
            </Button>
          </div>

          <Choices
            label="Mode"
            value={mode ?? "system"}
            onValueChange={setTheme}
          >
            {["light", "dark", "system"].map((value) => (
              <ToggleGroupItem
                key={value}
                value={value}
                className="flex-1 capitalize"
              >
                {value}
              </ToggleGroupItem>
            ))}
          </Choices>

          <Choices
            label="Base color"
            value={config.base}
            onValueChange={set("base")}
            className="grid grid-cols-3"
          >
            {Object.entries(bases).map(([value, { label, hue, chroma }]) => (
              <ToggleGroupItem
                key={value}
                value={value}
                className="justify-start"
              >
                {/* More chroma than the real grays, so the tints are visible at this size. */}
                <Swatch color={`oklch(0.55 ${0.07 * chroma} ${hue})`} />
                {label}
              </ToggleGroupItem>
            ))}
          </Choices>

          <Choices
            label="Color"
            value={config.color}
            onValueChange={set("color")}
            className="grid grid-cols-3"
          >
            {Object.entries(colors).map(([value, { label, light }]) => (
              <ToggleGroupItem
                key={value}
                value={value}
                className="justify-start"
              >
                <Swatch
                  color={
                    light ? `oklch(${light.join(" ")})` : "var(--foreground)"
                  }
                />
                {label}
              </ToggleGroupItem>
            ))}
          </Choices>

          <Choices
            label="Radius"
            value={config.radius}
            onValueChange={set("radius")}
          >
            {radii.map((value) => (
              <ToggleGroupItem
                key={value}
                value={value}
                className="flex-1 px-0"
              >
                {parseFloat(value)}
              </ToggleGroupItem>
            ))}
          </Choices>

          <Choices
            label="Density"
            value={config.density}
            onValueChange={set("density")}
          >
            {densities.map((value) => (
              <ToggleGroupItem
                key={value}
                value={value}
                className="flex-1 capitalize"
              >
                {value}
              </ToggleGroupItem>
            ))}
          </Choices>

          <Choices
            label="Button cursor"
            value={config.cursor}
            onValueChange={set("cursor")}
          >
            {cursors.map((value) => (
              <ToggleGroupItem
                key={value}
                value={value}
                className="flex-1 capitalize"
              >
                {value}
              </ToggleGroupItem>
            ))}
          </Choices>

          <IconLibraryPicker className="px-0" />

          <Button
            onClick={() => {
              setOpen(false)
              setCssOpen(true)
            }}
          >
            Copy CSS
          </Button>
        </PopoverContent>
      </Popover>

      <Dialog open={cssOpen} onOpenChange={setCssOpen}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Theme CSS</DialogTitle>
            <DialogDescription>
              Replace the <code>:root</code> and <code>.dark</code> blocks in
              your global CSS file with these.
            </DialogDescription>
          </DialogHeader>
          <pre className="max-h-96 overflow-auto rounded-lg bg-muted p-4 font-mono text-xs leading-5">
            {css}
          </pre>
          <DialogFooter>
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={
                <a
                  href={`data:text/css;charset=utf-8,${encodeURIComponent(css)}`}
                  download="theme.css"
                />
              }
            >
              Download
            </Button>
            <CopyButton value={css} label="Copy" />
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

export function Choices({
  label,
  value,
  onValueChange,
  className,
  children,
}: {
  label: string
  value: string
  onValueChange: (value: string) => void
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <ToggleGroup
        aria-label={label}
        variant="outline"
        size="sm"
        spacing={1}
        value={[value]}
        // Pressing the selected item would empty the group; keep it selected instead.
        onValueChange={([next]) => next && onValueChange(next)}
        className={cn("w-full", className)}
      >
        {children}
      </ToggleGroup>
    </div>
  )
}

function Swatch({ color }: { color: string }) {
  return (
    <span
      aria-hidden
      className="size-3 shrink-0 rounded-full"
      style={{ background: color }}
    />
  )
}
