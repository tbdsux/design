"use client"

import * as React from "react"
import { cn } from "cn"
// The core entry leaves out the raw HTML parser, so HTML in a reply shows as text.
import {
  Streamdown,
  useIsCodeFenceIncomplete,
  type ExtraProps,
  type StreamdownProps,
} from "streamdown/core"

import { useHighlightedCode } from "@/registry/default/hooks/use-highlighted-code"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/registry/default/ui/code-block"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/default/ui/table"

// Draws a Markdown element with a tag or a component of ours. Streamdown also passes
// each element its syntax tree `node`, which isn't a DOM prop.
function draw(Component: React.ElementType, classes?: string) {
  return function ResponseElement(props: ExtraProps & { className?: string }) {
    return (
      <Component
        {...props}
        node={undefined}
        className={cn(classes, props.className)}
      />
    )
  }
}

function ResponseLink({
  className,
  href,
  children,
  ...props
}: React.ComponentProps<"a">) {
  // Streamdown's stand-in address for a link or an image that is still streaming in.
  if (!href || href.startsWith("streamdown:")) {
    return <span className={className}>{children}</span>
  }

  // Not a footnote, a path on this site or an email address.
  const external = /^https?:/.test(href)

  return (
    <a
      data-slot="response-link"
      href={href}
      className={cn(
        "font-medium wrap-anywhere underline underline-offset-4",
        className
      )}
      {...props}
      // Last, since Streamdown sets a new tab on every link, even a footnote.
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  )
}

function ResponseCode({ children }: { children?: React.ReactNode }) {
  const incomplete = useIsCodeFenceIncomplete()
  // A fence is a <pre> with one <code>, which holds the text and names the language.
  const fence = React.isValidElement<React.ComponentProps<"code">>(children)
    ? children.props
    : {}
  const code =
    typeof fence.children === "string" ? fence.children.replace(/\n$/, "") : ""
  const language = /language-(\S+)/.exec(fence.className ?? "")?.[1] ?? "text"
  const lines = useHighlightedCode(code, language)

  return (
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>{language}</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={code} disabled={incomplete} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent>
        {lines.map((line, index) => (
          <CodeBlockLine key={index}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  )
}

const heading = "mt-5 font-semibold first:mt-0"

// Every element Streamdown styles is replaced here, so Tailwind never has to scan
// its package for classes.
const responseComponents: StreamdownProps["components"] = {
  h1: draw("h1", cn(heading, "text-lg")),
  h2: draw("h2", cn(heading, "text-base")),
  h3: draw("h3", heading),
  h4: draw("h4", heading),
  h5: draw("h5", heading),
  h6: draw("h6", heading),
  ul: draw("ul", "list-disc space-y-1 ps-5"),
  ol: draw("ol", "list-decimal space-y-1 ps-5"),
  // A task's checkbox takes the place of its bullet.
  li: draw(
    "li",
    "[&_input]:-ms-5 [&_input]:me-1.75 [&.task-list-item]:list-none [&>ol]:mt-1 [&>p+p]:mt-2 [&>ul]:mt-1"
  ),
  blockquote: draw(
    "blockquote",
    "space-y-3 border-s-2 ps-3 text-muted-foreground"
  ),
  hr: draw("hr", "my-5"),
  strong: "strong",
  sub: "sub",
  sup: "sup",
  code: draw(
    "code",
    "rounded-sm bg-muted px-1 py-0.5 font-mono text-[0.875em]"
  ),
  pre: ({ children }) => <ResponseCode>{children}</ResponseCode>,
  table: draw(Table),
  thead: draw(TableHeader),
  tbody: draw(TableBody),
  tr: draw(TableRow),
  th: draw(TableHead),
  td: draw(TableCell, "whitespace-normal"),
  a: draw(ResponseLink),
  // An image loads without a click, so a reply steered by someone else's text could put
  // private data in its URL. A link leaves that to the reader.
  img: ({ src, alt }) => (
    <ResponseLink href={typeof src === "string" ? src : undefined}>
      {alt || "Image"}
    </ResponseLink>
  ),
}

function Response({ className, components, ...props }: StreamdownProps) {
  const id = React.useId()

  return (
    <Streamdown
      data-slot="response"
      className={cn(
        "w-full min-w-0 space-y-3 text-sm leading-relaxed wrap-break-word",
        className
      )}
      components={
        components
          ? { ...responseComponents, ...components }
          : responseComponents
      }
      // Two replies on a page can both have a footnote 1.
      remarkRehypeOptions={{ clobberPrefix: `${id}-` }}
      {...props}
    />
  )
}

export { Response, ResponseLink }
