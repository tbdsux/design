import {
  Citation,
  CitationContent,
  CitationDescription,
  CitationSource,
  CitationTitle,
  CitationTrigger,
} from "@/registry/default/ui/citation"

export default function CitationLabel() {
  return (
    <p className="max-w-md text-sm leading-relaxed">
      Base UI keeps disabled toolbar buttons focusable, so keyboard users can
      still find them{" "}
      <Citation>
        <CitationTrigger
          href="https://base-ui.com/react/components/toolbar"
          target="_blank"
          rel="noreferrer"
          aria-label="Source: Toolbar, Base UI (opens in a new tab)"
          className="px-1.5"
        >
          base-ui.com
        </CitationTrigger>
        <CitationContent>
          <CitationSource>base-ui.com</CitationSource>
          <CitationTitle>Toolbar · Base UI</CitationTitle>
          <CitationDescription>
            Groups buttons and other controls, with arrow keys moving between them.
          </CitationDescription>
        </CitationContent>
      </Citation>
    </p>
  )
}
