import editorRegistry from "@tbdh-design/editor/registry.json"
import registry from "@tbdh-design/ui/registry.json"

export type RegistryItem = {
  name: string
  type: string
  title: string
  description: string
  categories?: string[]
  // `preview`: built on a Base UI preview component, whose API may change before it's stable.
  meta?: { preview?: boolean }
  dependencies?: string[]
  devDependencies?: string[]
  registryDependencies?: string[]
  files: { path: string; type: string; target?: string }[]
  cssVars?: Partial<Record<"theme" | "light" | "dark", Record<string, string>>>
  css?: Record<string, Record<string, Record<string, string>>>
}

export const registryName = registry.name

const byTitle = (a: RegistryItem, b: RegistryItem) => a.title.localeCompare(b.title)
const items = [...registry.items, ...editorRegistry.items] as RegistryItem[]

// The folder under registry/ that holds an item or one of its examples, such as
// editor-demo: "editor" for packages/editor, "default" for packages/ui.
export function registryStyle(name: string) {
  return editorRegistry.items.some(
    (item) => name === item.name || name.startsWith(`${item.name}-`)
  )
    ? "editor"
    : "default"
}

export const components = items.filter((item) => item.type === "registry:ui").sort(byTitle)

// Sidebar order of component categories; one not listed here goes last.
const categoryOrder = [
  "Common",
  "Inputs",
  "Selection",
  "Pickers",
  "Overlays",
  "Navigation",
  "Feedback",
  "Layout",
  "Data display",
  "AI",
]
const rank = (category: string) =>
  categoryOrder.includes(category) ? categoryOrder.indexOf(category) : categoryOrder.length

export const componentCategories = Object.entries(
  Object.groupBy(components, (item) => item.categories?.[0] ?? "Other")
).sort(([a], [b]) => rank(a) - rank(b))

const allBlocks = items.filter((item) => item.type === "registry:block").sort(byTitle)

// Blocks documented as sub-pages of a component: /docs/components/<parent>/<block>.
export const subpages: Record<string, RegistryItem[]> = {
  chart: allBlocks.filter((item) => item.name.startsWith("chart-")),
  form: allBlocks.filter((item) => item.name.startsWith("form-")),
}

// Every other block, made from several components, is shown on /blocks.
const subpageBlocks = new Set(Object.values(subpages).flat())
export const blocks = allBlocks.filter((item) => !subpageBlocks.has(item))

export const theme = items.find((item) => item.name === "theme")!

export const hooks = items.filter((item) => item.type === "registry:hook").sort(byTitle)

export function getComponent(name: string) {
  return components.find((item) => item.name === name)
}

export function getSubpage(parent: string, name: string) {
  return subpages[parent]?.find((item) => item.name === name)
}

export function getHook(name: string) {
  return hooks.find((item) => item.name === name)
}
