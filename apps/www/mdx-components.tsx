import type { MDXComponents } from "mdx/types"

import { CodeBlock } from "@/components/docs/code-block"
import { ComponentPreview } from "@/components/docs/component-preview"
import { InstallCommand } from "@/components/docs/install-command"
import { H2, H3 } from "@/components/docs/heading"
import { cn } from "@/lib/utils"

const components: MDXComponents = {
  h2: H2,
  h3: H3,
  p: ({ className, ...props }) => (
    <p className={cn("leading-7 not-first:mt-4", className)} {...props} />
  ),
  a: ({ className, ...props }) => (
    <a className={cn("font-medium underline underline-offset-4", className)} {...props} />
  ),
  ul: ({ className, ...props }) => (
    <ul className={cn("my-4 ml-6 list-disc [&>li]:mt-2", className)} {...props} />
  ),
  ol: ({ className, ...props }) => (
    <ol className={cn("my-4 ml-6 list-decimal [&>li]:mt-2", className)} {...props} />
  ),
  code: ({ className, ...props }) => (
    <code
      className={cn("rounded-sm bg-muted px-1 py-0.5 font-mono text-sm", className)}
      {...props}
    />
  ),
  // Fenced code blocks: MDX renders <pre><code className="language-x">.
  pre: ({ children }) => {
    const { className, children: code } = (
      children as React.ReactElement<{ className?: string; children: string }>
    ).props
    // One-line `npx`/`npm install` fences get a package manager switch.
    const npm = className === "language-bash" && code.trim().match(/^(npx|npm install) (.+)$/)
    if (npm) {
      return (
        <InstallCommand
          command={npm[1] === "npx" ? "run" : "install"}
          packages={npm[2]}
          className="my-4"
        />
      )
    }
    return (
      <CodeBlock
        code={code}
        lang={className?.replace("language-", "") ?? "text"}
        className="my-4"
      />
    )
  },
  table: ({ className, ...props }) => (
    <div className="my-6 w-full overflow-x-auto">
      <table className={cn("w-full text-sm", className)} {...props} />
    </div>
  ),
  th: ({ className, ...props }) => (
    <th
      className={cn("border-b px-3 py-2 text-left font-medium whitespace-nowrap", className)}
      {...props}
    />
  ),
  td: ({ className, ...props }) => (
    <td className={cn("border-b px-3 py-2 align-top", className)} {...props} />
  ),
  ComponentPreview,
}

export function useMDXComponents(): MDXComponents {
  return components
}
