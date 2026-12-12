import type { Metadata } from "next"
import Link from "next/link"

import { buttonVariants } from "@/registry/default/ui/button"

export const metadata: Metadata = { title: "Page not found" }

// Docs pages set dynamicParams = false, so an unknown slug 404s here, not in app/docs.
export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[calc(100svh-3.5rem)] max-w-7xl flex-col items-start justify-center gap-2 px-6 py-20">
      <p className="font-mono text-sm text-muted-foreground">404</p>
      <h1 className="text-3xl font-semibold tracking-tight">Page not found</h1>
      <p className="max-w-[60ch] text-muted-foreground">
        This page doesn&apos;t exist or has moved. Search the docs, or start from
        the introduction.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link href="/docs/introduction" className={buttonVariants()}>
          Back to docs
        </Link>
        <Link href="/" className={buttonVariants({ variant: "outline" })}>
          Home
        </Link>
      </div>
    </main>
  )
}
