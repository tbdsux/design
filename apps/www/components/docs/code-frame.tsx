"use client"

import { Fragment } from "react"

import { CopyButton } from "@/components/docs/copy-button"
import { cn } from "@/lib/utils"
import { useHighlightedCode } from "@/registry/default/hooks/use-highlighted-code"

const frameClassName = "relative rounded-xl bg-muted"
const codeClassName =
  "max-h-128 overflow-auto p-4 pr-12 text-sm leading-6 [&_span]:text-(--shiki-light) dark:[&_span]:text-(--shiki-dark)"

// Shows code the server already highlighted.
export function CodeFrame({
  code,
  html,
  className,
}: {
  code: string
  html: string
  className?: string
}) {
  return (
    <div className={cn(frameClassName, className)}>
      <CopyButton value={code} className="absolute top-2 right-2" />
      <div
        className={codeClassName}
        // Safe: Shiki escapes the code, and the code is our own source or docs.
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}

// Highlights in the browser, so code few readers pick isn't shipped highlighted.
// It shows as plain text until the highlighter loads.
export function BrowserCodeBlock({ code }: { code: string }) {
  const lines = useHighlightedCode(code, "tsx")

  return (
    <div className={frameClassName}>
      <CopyButton value={code.trimEnd()} className="absolute top-2 right-2" />
      <div className={codeClassName}>
        <pre>
          <code>
            {lines.map((line, i) => (
              <Fragment key={i}>
                {i > 0 && "\n"}
                <span className="line">{line}</span>
              </Fragment>
            ))}
          </code>
        </pre>
      </div>
    </div>
  )
}
