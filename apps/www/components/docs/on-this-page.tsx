"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type Heading = { id: string; text: string; level: number }

// Reads the headings from the rendered page, so links always match the real ids.
export function OnThisPage({ title = "On this page" }: { title?: string }) {
  const [headings, setHeadings] = React.useState<Heading[]>([])
  const [active, setActive] = React.useState<string>()

  React.useEffect(() => {
    const main = document.querySelector("main")
    if (!main) return
    let elements: HTMLElement[] = []
    let frame = 0

    // Runs in a frame callback: re-reads headings when the page content changed
    // (client navigation swaps it after the URL changes), then updates the active one.
    const refresh = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const found = [
          ...main.querySelectorAll<HTMLElement>("article :is(h2, h3)[id]"),
        ]
        if (
          found.length !== elements.length ||
          found.some((el, i) => el !== elements[i])
        ) {
          elements = found
          setHeadings(
            found.map((el) => ({
              id: el.id,
              text: el.textContent ?? "",
              level: el.tagName === "H2" ? 2 : 3,
            }))
          )
        }
        // Active = the last heading scrolled past the top quarter of the screen,
        // or the last one once the page can't scroll further.
        const atBottom =
          window.scrollY > 0 &&
          window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 2
        const passed = elements.filter(
          (el) => el.getBoundingClientRect().top < window.innerHeight / 4
        )
        setActive((atBottom ? elements.at(-1) : (passed.at(-1) ?? elements[0]))?.id)
      })
    }

    refresh()
    // Only a page swap changes the headings, so demos re-rendering inside the page
    // (tooltips, charts, typing) don't trigger a rescan.
    const hasHeading = (node: Node) =>
      node instanceof Element &&
      (node.matches("h2, h3") || node.querySelector("h2, h3") !== null)
    const observer = new MutationObserver((records) => {
      if (
        records.some(
          (record) =>
            [...record.addedNodes].some(hasHeading) ||
            [...record.removedNodes].some(hasHeading)
        )
      )
        refresh()
    })
    observer.observe(main, { childList: true, subtree: true })
    window.addEventListener("scroll", refresh, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener("scroll", refresh)
    }
  }, [])

  if (headings.length < 2) return null

  return (
    <nav aria-label={title} className="flex flex-col gap-2 text-sm">
      <div className="font-medium">{title}</div>
      <ul className="flex flex-col gap-1.5">
        {headings.map((heading) => (
          <li key={heading.id} className={cn(heading.level === 3 && "pl-3")}>
            <a
              href={`#${heading.id}`}
              aria-current={heading.id === active ? "location" : undefined}
              className="block text-muted-foreground transition-colors hover:text-foreground aria-[current=location]:font-medium aria-[current=location]:text-foreground"
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
