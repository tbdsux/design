import { readFile } from "node:fs/promises"
import path from "node:path"

// Reads a registry file, such as registry/default/ui/button.tsx, from the package
// that holds it. The literal "registry" segments keep Next from tracing the whole project.
export function readRegistryFile(file: string) {
  const relative = path.relative("registry", file)
  return readFile(
    file.startsWith("registry/editor/")
      ? path.join(process.cwd(), "../../packages/editor/registry", relative)
      : path.join(process.cwd(), "../../packages/ui/registry", relative),
    "utf8"
  )
}
