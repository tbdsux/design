"use client"

import * as React from "react"
import { cn } from "cn"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { useControllableState } from "@/registry/default/hooks/use-controllable-state"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockLine,
  CodeBlockHeader,
} from "@/registry/default/ui/code-block"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/default/ui/tabs"

const packageManagers = {
  npm: { install: "npm install", run: "npx" },
  pnpm: { install: "pnpm add", run: "pnpm dlx" },
  yarn: { install: "yarn add", run: "yarn dlx" },
  bun: { install: "bun add", run: "bunx --bun" },
}

type PackageManager = keyof typeof packageManagers

function InstallSnippet<T extends string = PackageManager>({
  packages,
  command = "install",
  // Built from packages unless given, so any tool (pip, uv, brew, cargo) can have a tab.
  commands = Object.fromEntries(
    Object.entries(packageManagers).map(([name, pm]) => [
      name,
      `${pm[command]} ${packages}`,
    ])
  ) as Record<T, string>,
  packageManager,
  defaultPackageManager = Object.keys(commands)[0] as T,
  onPackageManagerChange,
  className,
  ...props
}: Omit<React.ComponentProps<typeof CodeBlock>, "children"> &
  (
    | { packages: string; command?: "install" | "run"; commands?: never }
    | { commands: Record<T, string>; packages?: never; command?: never }
  ) & {
    packageManager?: NoInfer<T>
    defaultPackageManager?: NoInfer<T>
    onPackageManagerChange?: (packageManager: NoInfer<T>) => void
  }) {
  const [value, setValue] = useControllableState({
    value: packageManager,
    defaultValue: defaultPackageManager,
    onChange: onPackageManagerChange,
  })
  const names = Object.keys(commands) as T[]

  return (
    <CodeBlock
      data-slot="install-snippet"
      // The panel is the focus stop, so it gets the ring CodeBlock gives its content.
      className={cn(
        "has-[[data-slot=tabs-content]:focus-visible]:border-ring has-[[data-slot=tabs-content]:focus-visible]:ring-3 has-[[data-slot=tabs-content]:focus-visible]:ring-ring/50",
        className
      )}
      {...props}
    >
      <Tabs
        value={value}
        onValueChange={(next) => setValue(next as T)}
        className="gap-0"
      >
        <CodeBlockHeader>
          <IconPlaceholder
            lucide="SquareTerminalIcon"
            tabler="IconTerminal2"
            hugeicons="ComputerTerminal01Icon"
            phosphor="TerminalWindowIcon"
            remixicon="RiTerminalBoxLine"
            aria-hidden="true"
            className="size-4 shrink-0"
          />
          <TabsList variant="line" aria-label="Package manager">
            {names.map((name) => (
              <TabsTrigger key={name} value={name} className="font-mono">
                {name}
              </TabsTrigger>
            ))}
          </TabsList>
          <CodeBlockActions>
            <CodeBlockCopyButton value={commands[value]} />
          </CodeBlockActions>
        </CodeBlockHeader>
        {names.map((name) => (
          <TabsContent key={name} value={name}>
            {/* Wrapped, not scrolled, so the panel is the only keyboard stop. */}
            <CodeBlockContent wrap tabIndex={-1}>
              {/* One line, so the prompt sits beside the command; the prompt is left
                  out of selections and of the copied command. */}
              <CodeBlockLine>
                <span
                  aria-hidden="true"
                  className="me-2 text-muted-foreground select-none"
                >
                  $
                </span>
                {commands[name]}
              </CodeBlockLine>
            </CodeBlockContent>
          </TabsContent>
        ))}
      </Tabs>
    </CodeBlock>
  )
}

export { InstallSnippet, type PackageManager }
