"use client"

import * as React from "react"

import {
  Citation,
  CitationContent,
  CitationSource,
  CitationTitle,
  CitationTrigger,
} from "@/registry/default/ui/citation"
import { Response, ResponseLink } from "@/registry/default/ui/response"

const titles: Record<string, string> = {
  "https://developer.mozilla.org/en-US/docs/Web/CSS/field-sizing":
    "field-sizing - CSS | MDN",
  "https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/":
    "Toolbar Pattern | APG | WAI | W3C",
}

// The model is told to cite as [1](url), so a link we have a source for is a citation.
function Link({ href, children }: React.ComponentProps<"a">) {
  const title = href && titles[href]
  if (!title) return <ResponseLink href={href}>{children}</ResponseLink>
  return (
    <Citation>
      <CitationTrigger href={href} target="_blank" rel="noreferrer">
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </CitationTrigger>
      <CitationContent>
        <CitationSource>{new URL(href).hostname}</CitationSource>
        <CitationTitle>{title}</CitationTitle>
      </CitationContent>
    </Citation>
  )
}

// Kept outside the component: new components on every render would redraw every block.
const components = { a: Link }

export default function ResponseCitations() {
  return (
    <Response components={components} className="max-w-md">
      {`A textarea can grow with its text using \`field-sizing: content\` [1](https://developer.mozilla.org/en-US/docs/Web/CSS/field-sizing). A row of controls should be a single Tab stop [2](https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/).

Other links, such as [Base UI](https://base-ui.com), stay links.`}
    </Response>
  )
}
