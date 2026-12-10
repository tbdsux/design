import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { PageHeader } from "@/components/docs/page-header"
import { getPage, pages } from "@/lib/docs"

type Props = { params: Promise<{ name: string }> }

// Only pages listed in lib/docs.ts exist; anything else 404s.
export const dynamicParams = false

export function generateStaticParams() {
  return pages.map(({ name }) => ({ name }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getPage((await params).name)
  return { title: page?.title, description: page?.description }
}

export default async function Page({ params }: Props) {
  const page = getPage((await params).name)
  if (!page) notFound()

  const Doc = (await import(`@/content/docs/${page.name}.mdx`)).default

  return (
    <article className="flex max-w-3xl flex-col">
      <PageHeader
        title={page.title}
        description={page.description}
        doc={`docs/${page.name}.mdx`}
      />

      <Doc />
    </article>
  )
}
