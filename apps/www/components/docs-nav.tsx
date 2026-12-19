"use client"

import { Fragment } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { pages } from "@/lib/docs"
import { cn } from "@/lib/utils"
import { componentCategories, hooks, subpages } from "@/lib/registry"

type Section = {
  title: string
  base: string
  items: { name: string; title: string; meta?: { preview?: boolean } }[]
  subpages?: typeof subpages
}

const sections: Section[] = [
  { title: "Overview", base: "/docs", items: pages },
  ...componentCategories.map(([title, items = []]) => ({
    title,
    base: "/docs/components",
    items,
    subpages,
  })),
  { title: "Hooks", base: "/docs/hooks", items: hooks },
]

export function DocsNav() {
  const pathname = usePathname()

  const link = (href: string, title: string, sub = false, preview = false) => (
    <Link
      key={href}
      href={href}
      aria-current={pathname === href ? "page" : undefined}
      className={cn(
        "rounded-md px-2 py-1 text-sm text-muted-foreground hover:bg-muted hover:text-foreground aria-[current=page]:bg-muted aria-[current=page]:font-medium aria-[current=page]:text-foreground",
        sub && "md:ml-3"
      )}
    >
      {title}
      {preview && (
        <>
          {" "}
          <span className="text-xs text-warning">Preview</span>
        </>
      )}
    </Link>
  )

  return (
    <nav aria-label="Docs" className="flex flex-col gap-1">
      {sections.map((section) => (
        <div
          key={section.title}
          className="flex flex-col gap-1 not-first:mt-4 not-first:border-t not-first:pt-4"
        >
          <div className="px-2 pb-1 text-xs font-semibold text-foreground">
            {section.title}
          </div>
          <div className="flex flex-wrap gap-1 md:flex-col">
            {section.items.map((item) => {
              const href = `${section.base}/${item.name}`
              return (
                <Fragment key={item.name}>
                  {link(href, item.title, false, item.meta?.preview)}
                  {section.subpages?.[item.name]?.map((sub) =>
                    link(`${href}/${sub.name}`, sub.title, true)
                  )}
                </Fragment>
              )
            })}
          </div>
        </div>
      ))}
    </nav>
  )
}
