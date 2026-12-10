import { blocks, components, hooks, subpages } from "@/lib/registry"

// Overview pages, in sidebar order. Each one's body is content/docs/<name>.mdx.
export const pages = [
  {
    name: "introduction",
    title: "Introduction",
    description: "What this library is, what it's built on, its conventions and credits.",
  },
  {
    name: "get-started",
    title: "Get started",
    description: "Add the registry to your project and install your first component.",
  },
  {
    name: "styling",
    title: "Styling",
    description: "The theme's colors, elevation and motion, the shared tone and size props, density, and how to change a component's look.",
  },
  {
    name: "skills",
    title: "Skills",
    description: "Give your coding agent the context to add and use these components.",
  },
]

export function getPage(name: string) {
  return pages.find((page) => page.name === name)
}

type Item = { name: string; title: string; description: string }

// Every docs page, for search. `doc` is its MDX body under content/, if it has one.
const entry = (section: string, item: Item, href: string, doc?: string) => ({
  section,
  title: item.title,
  description: item.description,
  href,
  doc,
})

export const allPages = [
  ...pages.map((page) => entry("Overview", page, `/docs/${page.name}`, `docs/${page.name}.mdx`)),
  ...components.flatMap((item) => [
    entry("Components", item, `/docs/components/${item.name}`, `components/${item.name}.mdx`),
    ...(subpages[item.name] ?? []).map((sub) =>
      entry(
        "Components",
        sub,
        `/docs/components/${item.name}/${sub.name}`,
        `components/${item.name}/${sub.name}.mdx`
      )
    ),
  ]),
  ...hooks.map((item) => entry("Hooks", item, `/docs/hooks/${item.name}`, `hooks/${item.name}.mdx`)),
  ...blocks.map((item) => entry("Blocks", item, `/blocks#${item.name}`)),
]
