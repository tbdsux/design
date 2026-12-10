import { readFile } from "node:fs/promises"
import path from "node:path"
import Link from "next/link"

import { iconLibraries } from "@shadcn/registry/internal/icons/libraries"

import { CodeBlock, SourceCodeBlock } from "@/components/docs/code-block"
import { InstallCommand } from "@/components/docs/install-command"
import { IconLibrarySwitch } from "@/components/icon-library"
import {
  getComponent,
  getHook,
  registryName,
  type RegistryItem,
} from "@/lib/registry"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/default/ui/tabs"

type CssRules = { [selector: string]: string | CssRules }

// Writes registry css as CSS text: objects become blocks, strings declarations.
function toCss(rules: CssRules, indent = ""): string {
  return Object.entries(rules)
    .map(([key, value]) =>
      typeof value === "string"
        ? `${indent}${key}: ${value};`
        : `${indent}${key} {\n${toCss(value, `${indent}  `)}\n${indent}}`
    )
    .join(indent ? "\n" : "\n\n")
}

// The item's CSS as `shadcn add` writes it: tokens, then its own rules.
function itemCss({ cssVars = {}, css }: RegistryItem) {
  const vars = (values: Record<string, string> = {}) =>
    Object.fromEntries(
      Object.entries(values).map(([name, value]) => [`--${name}`, value])
    )
  const rules: CssRules = {
    "@theme inline": vars(cssVars.theme),
    ":root": vars(cssVars.light),
    ".dark": vars(cssVars.dark),
    ...css,
  }
  return toCss(
    Object.fromEntries(
      Object.entries(rules).filter(([, body]) => Object.keys(body).length)
    )
  )
}

// Built from the item's registry.json entry, so it stays in sync with what `shadcn add` installs.
export async function Installation({ item }: { item: RegistryItem }) {
  const sources = await Promise.all(
    item.files.map((file) =>
      // The literal "registry" segment keeps Next from tracing the whole project.
      readFile(
        path.join(
          process.cwd(),
          "../../packages/ui/registry",
          path.relative("registry", file.path)
        ),
        "utf8"
      )
    )
  )
  const dependencies = item.dependencies ?? []
  const install = (packages: readonly string[]) => (
    <InstallCommand packages={packages.join(" ")} />
  )
  // The CLI expects the icon package from `shadcn init`; a manual install needs it too.
  const usesIcons = sources.some((code) => code.includes("IconPlaceholder"))
  const own = `@${registryName}/`
  // Items from other registries, e.g. @bklit/area-chart, have no page here.
  const external = (item.registryDependencies ?? []).filter(
    (dep) => !dep.startsWith(own)
  )
  const components = (item.registryDependencies ?? [])
    .filter((dep) => dep.startsWith(own))
    .map((dep) => {
      const name = dep.replace(own, "")
      const hook = getHook(name)
      const component = getComponent(name)
      // Only components and hooks have pages; anything else is named without a link.
      if (hook) return { name, title: hook.title, href: `/docs/hooks/${name}` }
      if (component)
        return {
          name,
          title: component.title,
          href: `/docs/components/${name}`,
        }
      return { name, title: name }
    })
  const css = itemCss(item)

  return (
    <Tabs defaultValue="command" className="my-6">
      <TabsList>
        <TabsTrigger value="command">Command</TabsTrigger>
        <TabsTrigger value="manual">Manual</TabsTrigger>
      </TabsList>
      <TabsContent value="command">
        <InstallCommand
          command="run"
          packages={`shadcn@latest add @${registryName}/${item.name}`}
        />
      </TabsContent>
      <TabsContent value="manual">
        <ol className="ml-5 flex list-decimal flex-col gap-6 text-sm marker:font-medium marker:text-muted-foreground">
          {(dependencies.length > 0 || usesIcons) && (
            <li className="flex flex-col gap-3 pl-2">
              <p>Install the following dependencies:</p>
              {usesIcons ? (
                <IconLibrarySwitch
                  variants={Object.fromEntries(
                    Object.values(iconLibraries).map((library) => [
                      library.name,
                      install([...dependencies, ...library.packages]),
                    ])
                  )}
                />
              ) : (
                install(dependencies)
              )}
            </li>
          )}
          {external.length > 0 && (
            <li className="flex flex-col gap-3 pl-2">
              <p>Add these from their own registries:</p>
              <InstallCommand
                command="run"
                packages={`shadcn@latest add ${external.join(" ")}`}
              />
            </li>
          )}
          {components.length > 0 && (
            <li className="pl-2">
              Add these components first:{" "}
              {components.map((dep, i) => (
                <span key={dep.name}>
                  {i > 0 && ", "}
                  {dep.href ? (
                    <Link
                      href={dep.href}
                      className="font-medium underline underline-offset-4"
                    >
                      {dep.title}
                    </Link>
                  ) : (
                    <code>{dep.title}</code>
                  )}
                </span>
              ))}
              .
            </li>
          )}
          {css && (
            <li className="flex flex-col gap-3 pl-2">
              <p>
                Add this to your global CSS, merging it into the blocks you
                already have:
              </p>
              <CodeBlock lang="css" code={css} />
            </li>
          )}
          <li className="flex flex-col gap-3 pl-2">
            <p>Copy and paste the following code into your project.</p>
            {sources.map((code, i) => (
              <SourceCodeBlock key={item.files[i].path} code={code} />
            ))}
          </li>
          <li className="pl-2">
            Update the import paths to match your project setup.
          </li>
        </ol>
      </TabsContent>
    </Tabs>
  )
}
