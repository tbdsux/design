import { ShimmeringText } from "@/registry/default/ui/shimmering-text"

export default function ShimmeringTextColors() {
  return (
    <div className="flex flex-col items-center gap-4">
      <ShimmeringText className="text-2xl font-semibold tracking-tight [--color:var(--color-primary)] [--shimmering-color:var(--color-muted-foreground)]">
        Generating your report
      </ShimmeringText>
      <ShimmeringText
        duration={3}
        className="text-sm [--shimmering-color:var(--color-sky-500)]"
      >
        Searching 1,204 documents
      </ShimmeringText>
    </div>
  )
}
