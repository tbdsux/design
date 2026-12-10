import { DocsNav } from "@/components/docs-nav"
import { OnThisPage } from "@/components/docs/on-this-page"
import { IconLibraryPicker } from "@/components/icon-library"

// Sits under the 3.5rem site header, so sticky parts start below it.
export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex max-w-7xl flex-col md:flex-row">
      <aside className="flex shrink-0 flex-col gap-6 border-b p-6 md:sticky md:top-14 md:h-[calc(100svh-3.5rem)] md:w-56 md:overflow-y-auto md:border-r md:border-b-0">
        <IconLibraryPicker />
        <DocsNav />
      </aside>
      <main className="flex min-w-0 flex-1 gap-10 p-6 md:p-10 lg:px-16 xl:gap-16">
        <div className="min-w-0 flex-1">{children}</div>
        <aside className="hidden w-44 shrink-0 xl:block">
          <div className="sticky top-24 max-h-[calc(100svh-8.5rem)] overflow-y-auto pb-10">
            <OnThisPage />
          </div>
        </aside>
      </main>
    </div>
  )
}
