import { Fragment } from "react"
import type { Metadata } from "next"

import { ComponentPreview } from "@/components/docs/component-preview"
import { H2, H3 } from "@/components/docs/heading"
import { Installation } from "@/components/docs/installation"
import { OnThisPage } from "@/components/docs/on-this-page"
import { blocks } from "@/lib/registry"

const title = "Blocks"
const description =
  "Components put together into screens you can install and change, like any component."

export const metadata: Metadata = { title, description }

// One section per registry category, A to Z. The nav indents each block under its section.
const sections = Object.entries(
  Object.groupBy(blocks, (item) => item.categories?.[0] ?? "Other")
).sort(([a], [b]) => a.localeCompare(b))

export default function Page() {
  return (
    // Same columns as the docs layout: a sticky nav under the 3.5rem site header.
    <div className="mx-auto flex max-w-7xl">
      <aside className="hidden w-56 shrink-0 border-r p-6 md:sticky md:top-14 md:block md:h-[calc(100svh-3.5rem)] md:overflow-y-auto">
        <OnThisPage title="Blocks" />
      </aside>
      <main className="min-w-0 flex-1 p-6 md:p-10 lg:px-16">
        <article className="flex flex-col">
          <div className="flex max-w-2xl flex-col gap-2">
            <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
            <p className="text-muted-foreground">{description}</p>
          </div>

          {sections.map(([category, items = []]) => (
            <Fragment key={category}>
              <H2 id={category.toLowerCase().replaceAll(" ", "-")}>
                {category}
              </H2>
              {items.map((item) => (
                <Fragment key={item.name}>
                  <H3 id={item.name}>{item.title}</H3>
                  <p className="mt-2 text-muted-foreground">
                    {item.description}
                  </p>
                  {/* The demo only renders the block, so the Code tab shows the block itself. */}
                  <ComponentPreview
                    name={`${item.name}-demo`}
                    source={item.files[0].path}
                  />
                  <Installation item={item} />
                </Fragment>
              ))}
            </Fragment>
          ))}
        </article>
      </main>
    </div>
  )
}
