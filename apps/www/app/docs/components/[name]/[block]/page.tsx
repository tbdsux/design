import { existsSync } from "node:fs"
import path from "node:path"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ComponentPreview } from "@/components/docs/component-preview"
import { H2 } from "@/components/docs/heading"
import { Installation } from "@/components/docs/installation"
import { PageHeader } from "@/components/docs/page-header"
import { getSubpage, subpages } from "@/lib/registry"

type Props = { params: Promise<{ name: string; block: string }> }

// Only blocks listed in `subpages` get a page; anything else 404s.
export const dynamicParams = false

export function generateStaticParams() {
  return Object.entries(subpages).flatMap(([name, items]) =>
    items.map((item) => ({ name, block: item.name }))
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name, block } = await params
  const item = getSubpage(name, block)
  return { title: item?.title, description: item?.description }
}

export default async function Page({ params }: Props) {
  const { name, block } = await params
  const item = getSubpage(name, block)
  if (!item) notFound()

  // Usage and API docs are optional: content/components/<name>/<block>.mdx.
  const doc = `components/${name}/${block}.mdx`
  const Doc = existsSync(path.join(process.cwd(), "content", doc))
    ? (await import(`@/content/components/${name}/${block}.mdx`)).default
    : null

  return (
    <article className="flex max-w-3xl flex-col">
      <PageHeader
        title={item.title}
        description={item.description}
        doc={doc}
        item={item}
        demo={item.files[0].path}
      />

      {/* The demo only renders the block, so the Code tab shows the block itself. */}
      <ComponentPreview name={`${item.name}-demo`} source={item.files[0].path} />

      <H2 id="installation">Installation</H2>
      <Installation item={item} />

      {Doc && <Doc />}
    </article>
  )
}
