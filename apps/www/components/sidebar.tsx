import { Sidebar as DocsSidebar } from "@docpine/ui/sidebar"

import { IconLibraryPicker } from "@/components/icon-library"

export function Sidebar(props: React.ComponentProps<typeof DocsSidebar>) {
  return (
    <div className="flex flex-col gap-6">
      <IconLibraryPicker className="needs-js" />
      <DocsSidebar {...props} />
    </div>
  )
}
