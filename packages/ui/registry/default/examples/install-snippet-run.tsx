import { InstallSnippet } from "@/registry/default/ui/install-snippet"

export default function InstallSnippetRun() {
  return (
    <InstallSnippet
      command="run"
      packages="shadcn@latest add @tbdh-design/install-snippet"
      className="max-w-md"
    />
  )
}
