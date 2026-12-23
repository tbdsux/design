"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

// `base` marks the link current anywhere in its section; /docs has no index page.
const links = [
  { href: "/docs/introduction", base: "/docs", title: "Docs" },
  { href: "/blocks", base: "/blocks", title: "Blocks" },
  { href: "/editor", base: "/editor", title: "Editor" },
]

export function SiteNav() {
  const pathname = usePathname()

  return (
    <nav aria-label="Main" className="flex items-center gap-1">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={pathname.startsWith(link.base) ? "true" : undefined}
          className="rounded-md px-2 py-1 text-sm text-muted-foreground hover:text-foreground aria-current:font-medium aria-current:text-foreground"
        >
          {link.title}
        </Link>
      ))}
    </nav>
  )
}
