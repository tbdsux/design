import { existsSync } from "node:fs"
import path from "node:path"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ComponentPreview } from "@/components/docs/component-preview"
import { H2 } from "@/components/docs/heading"
import { Installation } from "@/components/docs/installation"
import { PageHeader } from "@/components/docs/page-header"
import { components, getComponent, registryStyle } from "@/lib/registry"

type Props = { params: Promise<{ name: string }> }

// Only names listed in registry.json get a page; anything else 404s.
export const dynamicParams = false

export function generateStaticParams() {
  return components.map(({ name }) => ({ name }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = getComponent((await params).name)
  return { title: item?.title, description: item?.description }
}

export default async function Page({ params }: Props) {
  const item = getComponent((await params).name)
  if (!item) notFound()

  // Usage, examples and API docs are optional: content/components/<name>.mdx.
  const hasDoc = existsSync(
    path.join(process.cwd(), "content/components", `${item.name}.mdx`)
  )
  const Doc = hasDoc
    ? (await import(`@/content/components/${item.name}.mdx`)).default
    : null

  return (
    <article className="flex max-w-3xl flex-col">
      <PageHeader
        title={item.title}
        description={item.description}
        doc={`components/${item.name}.mdx`}
        item={item}
        demo={`registry/${registryStyle(item.name)}/examples/${item.name}-demo.tsx`}
      />

      <ComponentPreview name={`${item.name}-demo`} />

      <H2 id="installation">Installation</H2>
      <Installation item={item} />

      {Doc && <Doc />}
    </article>
  )
}
