import { existsSync } from "node:fs"
import path from "node:path"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { H2 } from "@/components/docs/heading"
import { Installation } from "@/components/docs/installation"
import { PageHeader } from "@/components/docs/page-header"
import { getHook, hooks } from "@/lib/registry"

type Props = { params: Promise<{ name: string }> }

// Only hooks listed in registry.json get a page; anything else 404s.
export const dynamicParams = false

export function generateStaticParams() {
  return hooks.map(({ name }) => ({ name }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = getHook((await params).name)
  return { title: item?.title, description: item?.description }
}

export default async function Page({ params }: Props) {
  const item = getHook((await params).name)
  if (!item) notFound()

  // Usage and API docs are optional: content/hooks/<name>.mdx.
  const hasDoc = existsSync(
    path.join(process.cwd(), "content/hooks", `${item.name}.mdx`)
  )
  const Doc = hasDoc
    ? (await import(`@/content/hooks/${item.name}.mdx`)).default
    : null

  return (
    <article className="flex max-w-3xl flex-col">
      <PageHeader
        title={item.title}
        description={item.description}
        doc={`hooks/${item.name}.mdx`}
        item={item}
      />

      <H2 id="installation">Installation</H2>
      <Installation item={item} />

      {Doc && <Doc />}
    </article>
  )
}
