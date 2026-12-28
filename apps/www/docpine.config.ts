import type { Config } from "@shadcn/registry/internal/get-config"
import { iconLibraries } from "@shadcn/registry/internal/icons/libraries"
import { transformIcons } from "@shadcn/registry/internal/transformers/transform-icons"
import { defineConfig } from "@docpine/kit"
import { format } from "prettier"

export default defineConfig({
  title: "tbdh-design",
  description:
    "The component library for tbdh.dev projects: React components for dashboards and AI interfaces, built on Base UI.",
  site: "https://design.tbdh.dev",
  content: "./content",
  theme: "./theme.css",
  repo: "https://github.com/tbdsux/design",
  editUrl: "https://github.com/tbdsux/design/edit/main/apps/www/{path}",
  links: [
    { title: "Docs", href: "/docs/introduction", section: "/docs" },
    { title: "Blocks", href: "/blocks" },
    { title: "Editor", href: "/editor" },
  ],
  redirects: { "/docs": "/docs/introduction" },
  previews: [
    "../../packages/ui/registry/default/examples",
    "../../packages/editor/registry/editor/examples",
  ],
  registry: {
    files: [
      "../../packages/ui/registry.json",
      "../../packages/editor/registry.json",
    ],
    install: "@tbdh-design/{name}",
  },
  components: {
    BlocksLayout: "./components/blocks-layout.tsx",
    EditorPage: "./components/editor-page.tsx",
    Footer: "./components/footer.tsx",
    Head: "./components/head.tsx",
    Landing: "./components/landing.tsx",
    Logo: "./components/logo.tsx",
    Sidebar: "./components/sidebar.tsx",
  },
  // Some examples show the components inside a Next.js app.
  alias: {
    "next/image": "./shims/next-image.tsx",
    "next/link": "./shims/next-link.tsx",
  },
  // Registry source names each icon in every library with IconPlaceholder. Readers see
  // the code `shadcn add` writes for the library they picked, made by its own transform.
  async showCode(code) {
    if (!code.includes("IconPlaceholder")) return code
    const versions = await Promise.all(
      Object.values(iconLibraries).map(async ({ name, title }) => {
        const config = { iconLibrary: name } as Config
        const shown = await transformIcons(code, {
          filename: "",
          raw: code,
          config,
        })
        const text = await format(shown, {
          parser: "typescript",
          semi: false,
          trailingComma: "es5",
        })
        return [title, text] as const
      })
    )
    return { sync: "icon-library", versions: Object.fromEntries(versions) }
  },
})
