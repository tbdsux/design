"use client"

import { useMediaQuery } from "@/registry/default/hooks/use-media-query"
import { Badge } from "@/registry/default/ui/badge"

const queries = [
  "(min-width: 1024px)",
  "(prefers-color-scheme: dark)",
  "(prefers-reduced-motion: reduce)",
  "(pointer: coarse)",
]

function Query({ query }: { query: string }) {
  const matches = useMediaQuery(query)
  return (
    <li className="flex items-center justify-between gap-4">
      <code className="font-mono text-sm">{query}</code>
      <Badge variant={matches ? "default" : "outline"}>
        {matches ? "Matches" : "No match"}
      </Badge>
    </li>
  )
}

export default function UseMediaQueryDemo() {
  return (
    <ul className="flex w-full max-w-sm flex-col gap-3">
      {queries.map((query) => (
        <Query key={query} query={query} />
      ))}
    </ul>
  )
}
