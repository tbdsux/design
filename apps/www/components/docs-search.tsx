"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { SearchIcon } from "lucide-react"

import { allPages } from "@/lib/docs"
import { Button } from "@/registry/default/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/registry/default/ui/command"
import { Kbd } from "@/registry/default/ui/kbd"

// One per page and one per ## / ### heading, from app/search.json.
type Entry = {
  section: string
  title: string
  href: string
  heading?: string
  text: string
}

const sections = Object.entries(
  Object.groupBy(allPages, (page) => page.section)
)

// Every word must appear. Page titles rank first, then headings, then body text.
function search(index: Entry[], words: string[]) {
  const has = (value: string) => words.every((word) => value.includes(word))
  return index
    .flatMap((entry) => {
      const title = entry.title.toLowerCase()
      // A title match is shown once, as the page; its sections would only repeat it.
      if (has(title)) return entry.heading ? [] : [{ entry, rank: 0 }]
      const heading = `${title} ${entry.heading?.toLowerCase() ?? ""}`
      if (has(heading)) return [{ entry, rank: 1 }]
      return has(`${heading} ${entry.text.toLowerCase()}`)
        ? [{ entry, rank: 2 }]
        : []
    })
    .sort((a, b) => a.rank - b.rank)
    .slice(0, 50)
    .map(({ entry, rank }) => {
      const text = entry.text.toLowerCase()
      const at =
        rank < 2
          ? 0
          : Math.min(
              ...words.map((word) => text.indexOf(word)).filter((i) => i >= 0)
            )
      // Start at a word, about 20 characters before the match.
      const start = at > 20 ? text.lastIndexOf(" ", at - 20) + 1 : 0
      return {
        ...entry,
        snippet: (start > 0 ? "…" : "") + entry.text.slice(start, start + 160),
      }
    })
}

// Bolds each query word in text. Longest first, so "ab" wins over "a" inside it.
function highlight(text: string, words: string[]) {
  if (!words.length) return text
  const pattern = [...words]
    .sort((a, b) => b.length - a.length)
    .map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|")
  // Splitting on a capture group puts the matches at the odd indexes.
  return text.split(new RegExp(`(${pattern})`, "i")).map((part, i) =>
    i % 2 ? (
      <mark key={i} className="bg-transparent font-medium text-foreground">
        {part}
      </mark>
    ) : (
      part
    )
  )
}

// One request at a time, shared by every open; a failed one is forgotten so the
// next open retries.
let indexRequest: Promise<Entry[]> | undefined

function loadIndex() {
  indexRequest ??= fetch("/search.json")
    .then((response) => {
      if (!response.ok) throw new Error(`search.json: ${response.status}`)
      return response.json() as Promise<Entry[]>
    })
    .catch((error) => {
      indexRequest = undefined
      throw error
    })
  return indexRequest
}

export function DocsSearch() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [index, setIndex] = useState<Entry[] | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      // A demo on the page may take ⌘K too; whichever listener runs first wins.
      if (
        event.key.toLowerCase() === "k" &&
        (event.metaKey || event.ctrlKey) &&
        !event.defaultPrevented
      ) {
        event.preventDefault()
        setOpen((open) => !open)
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [])

  // Fetched on first open, so pages don't carry the whole docs text. Closing
  // clears a failure, so the next open retries without showing a stale error.
  useEffect(() => {
    if (!open || index) return
    let current = true
    loadIndex().then(setIndex, () => current && setFailed(true))
    return () => {
      current = false
      setFailed(false)
    }
  }, [open, index])

  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const results = words.length ? search(index ?? [], words) : null

  const go = (href: string) => {
    setOpen(false)
    router.push(href)
  }

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        className="ml-auto text-muted-foreground md:w-56 md:justify-start"
        aria-label="Search docs"
        onClick={() => setOpen(true)}
      >
        <SearchIcon />
        <span className="hidden md:inline">Search docs...</span>
        <Kbd className="ml-auto hidden md:inline-flex">⌘K</Kbd>
      </Button>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Search docs"
        description="Search pages, components, hooks and blocks."
      >
        <Command shouldFilter={false}>
          <CommandInput
            placeholder="Search docs..."
            value={query}
            onValueChange={setQuery}
          />
          <CommandList>
            <CommandEmpty>
              {index
                ? "No results found."
                : failed
                  ? "Couldn't load search. Close and reopen to try again."
                  : "Loading..."}
            </CommandEmpty>
            {results
              ? results.length > 0 && (
                  // In a group, like the browse list, for the same padding.
                  <CommandGroup>
                    {results.map((result) => (
                      <CommandItem
                        key={result.href}
                        value={result.href}
                        onSelect={() => go(result.href)}
                      >
                        <div className="flex min-w-0 flex-col">
                          <span>
                            {highlight(result.title, words)}
                            {result.heading && (
                              <span className="text-muted-foreground">
                                {" "}
                                › {highlight(result.heading, words)}
                              </span>
                            )}
                          </span>
                          {result.snippet && (
                            <span className="truncate text-xs text-muted-foreground">
                              {highlight(result.snippet, words)}
                            </span>
                          )}
                        </div>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                )
              : sections.map(([heading, pages]) => (
                  <CommandGroup key={heading} heading={heading}>
                    {pages?.map((page) => (
                      <CommandItem
                        key={page.href}
                        value={page.href}
                        onSelect={() => go(page.href)}
                      >
                        {page.title}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                ))}
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}
