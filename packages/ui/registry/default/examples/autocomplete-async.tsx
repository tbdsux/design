"use client"

import * as React from "react"

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompleteStatus,
} from "@/registry/default/ui/autocomplete"
import { Spinner } from "@/registry/default/ui/spinner"

const people = [
  "Ada Lovelace",
  "Alan Turing",
  "Barbara Liskov",
  "Donald Knuth",
  "Edsger Dijkstra",
  "Grace Hopper",
  "Katherine Johnson",
  "Linus Torvalds",
  "Margaret Hamilton",
  "Tim Berners-Lee",
]

// Stands in for a request to your API.
function search(query: string, signal: AbortSignal) {
  return new Promise<string[]>((resolve, reject) => {
    const timer = setTimeout(() => {
      const q = query.toLowerCase()
      resolve(people.filter((name) => name.toLowerCase().includes(q)))
    }, 600)
    signal.addEventListener("abort", () => {
      clearTimeout(timer)
      reject(signal.reason)
    })
  })
}

export default function AutocompleteAsync() {
  const [query, setQuery] = React.useState("")
  const [results, setResults] = React.useState<string[]>([])
  const [loading, setLoading] = React.useState(false)
  const request = React.useRef<AbortController | null>(null)

  function handleValueChange(next: string) {
    setQuery(next)
    request.current?.abort()
    if (!next) {
      setResults([])
      setLoading(false)
      return
    }
    const controller = new AbortController()
    request.current = controller
    setLoading(true)
    search(next, controller.signal)
      .then((found) => {
        setResults(found)
        setLoading(false)
      })
      .catch(() => {}) // A newer query aborted this one.
  }

  let status: React.ReactNode = null
  if (loading) {
    status = (
      <>
        <Spinner />
        Searching…
      </>
    )
  } else if (query && results.length === 0) {
    status = `No one matches "${query}".`
  }

  return (
    <Autocomplete
      items={results}
      value={query}
      onValueChange={handleValueChange}
      filter={null}
    >
      <AutocompleteInput
        placeholder="Search people"
        aria-label="Search people"
        className="w-64"
      />
      <AutocompleteContent>
        <AutocompleteStatus>{status}</AutocompleteStatus>
        <AutocompleteList>
          {(name: string) => (
            <AutocompleteItem key={name} value={name}>
              {name}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}
