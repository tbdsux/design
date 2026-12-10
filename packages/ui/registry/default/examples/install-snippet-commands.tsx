import { InstallSnippet } from "@/registry/default/ui/install-snippet"

export default function InstallSnippetCommands() {
  return (
    <InstallSnippet
      commands={{
        uv: "uv add httpx",
        pip: "pip install httpx",
        poetry: "poetry add httpx",
      }}
      className="max-w-md"
    />
  )
}
