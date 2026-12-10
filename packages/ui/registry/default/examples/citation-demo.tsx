import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  Citation,
  CitationContent,
  CitationDescription,
  CitationSource,
  CitationTitle,
  CitationTrigger,
} from "@/registry/default/ui/citation"

const sources = [
  {
    href: "https://developer.mozilla.org/en-US/docs/Web/CSS/field-sizing",
    site: "developer.mozilla.org",
    title: "field-sizing - CSS | MDN",
    description:
      "Reference for the CSS property that lets inputs and textareas size themselves to their content.",
  },
  {
    href: "https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/",
    site: "w3.org",
    title: "Toolbar Pattern | APG | WAI | W3C",
    description:
      "How a toolbar should behave for keyboard and screen reader users, with examples.",
  },
]

function Cite({ index }: { index: number }) {
  const source = sources[index]
  return (
    <Citation>
      <CitationTrigger href={source.href} target="_blank" rel="noreferrer">
        {index + 1}
        <span className="sr-only"> (opens in a new tab)</span>
      </CitationTrigger>
      <CitationContent>
        <CitationSource>
          <IconPlaceholder
            lucide="GlobeIcon"
            tabler="IconWorld"
            hugeicons="Globe02Icon"
            phosphor="GlobeIcon"
            remixicon="RiGlobalLine"
            aria-hidden="true"
          />
          {source.site}
        </CitationSource>
        <CitationTitle>{source.title}</CitationTitle>
        <CitationDescription>{source.description}</CitationDescription>
      </CitationContent>
    </Citation>
  )
}

export default function CitationDemo() {
  return (
    <p className="max-w-md text-sm leading-relaxed">
      A textarea can grow with its text using <code>field-sizing: content</code>
      , with no script to measure it <Cite index={0} />. A row of controls like
      this one should be a single Tab stop, with the arrow keys moving between
      its buttons <Cite index={1} />.
    </p>
  )
}
