import { blocks } from "@/lib/registry"

// One section per registry category, A to Z, as in content/blocks.mdx.
const sections = Object.entries(
  Object.groupBy(blocks, (item) => item.categories?.[0] ?? "Other")
).sort(([a], [b]) => a.localeCompare(b))

// A nav of every block beside the blocks themselves.
export function BlocksLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="-my-10 flex">
      <aside className="not-prose hidden w-56 shrink-0 border-r py-6 pr-6 md:sticky md:top-14 md:block md:h-[calc(100svh-3.5rem)] md:overflow-y-auto">
        <nav aria-label="Blocks" className="flex flex-col gap-2 text-sm">
          <div className="font-medium">Blocks</div>
          <ul className="flex flex-col gap-1.5">
            {sections.map(([category, items = []]) => (
              <li key={category} className="flex flex-col gap-1.5">
                <a
                  href={`#${category.toLowerCase().replaceAll(" ", "-")}`}
                  className="text-muted-foreground hover:text-foreground"
                >
                  {category}
                </a>
                {items.map((item) => (
                  <a
                    key={item.name}
                    href={`#${item.name}`}
                    className="pl-3 text-muted-foreground hover:text-foreground"
                  >
                    {item.title}
                  </a>
                ))}
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      <article className="min-w-0 flex-1 py-10 md:pl-10 lg:px-16">
        <h1 className="text-3xl font-semibold tracking-tight">Blocks</h1>
        <p className="max-w-2xl text-muted-foreground">
          Components put together into screens you can install and change, like
          any component.
        </p>
        {children}
      </article>
    </div>
  )
}
