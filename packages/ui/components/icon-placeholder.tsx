"use client"

import {
  lazy,
  Suspense,
  useSyncExternalStore,
  type ComponentProps,
  type ComponentType,
} from "react"
import type * as Hugeicons from "@hugeicons/core-free-icons"
import type { IconSvgElement } from "@hugeicons/react"
import type * as Phosphor from "@phosphor-icons/react"
import type * as Remix from "@remixicon/react"
import {
  iconLibraries,
  type IconLibraryName,
} from "@shadcn/registry/internal/icons/libraries"
import type * as Tabler from "@tabler/icons-react"
import type * as Lucide from "lucide-react"

// Registry code names its icon in every library. `shadcn add` keeps the one the
// user's components.json picks as `iconLibrary` and drops this import, so it never ships.

const storageKey = "icon-library"
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener("storage", listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", listener)
  }
}

// Storage throws where it's blocked, e.g. in some sandboxed iframes; the choice
// then lasts until the page reloads.
let unsaved: string | null = null

function getIconLibrary(): IconLibraryName {
  let value = unsaved
  try {
    value = localStorage.getItem(storageKey) ?? unsaved
  } catch {}
  return value && Object.hasOwn(iconLibraries, value)
    ? (value as IconLibraryName)
    : "lucide"
}

export function useIconLibrary() {
  return useSyncExternalStore<IconLibraryName>(
    subscribe,
    getIconLibrary,
    () => "lucide"
  )
}

export function setIconLibrary(library: IconLibraryName) {
  unsaved = library
  try {
    localStorage.setItem(storageKey, library)
  } catch {}
  listeners.forEach((listener) => listener())
}

type IconProps = ComponentProps<"svg">
type NamedIconProps = IconProps & { name: string }

function byName(load: () => Promise<object>) {
  return lazy(async () => {
    const icons = (await load()) as Record<string, ComponentType<IconProps>>
    return {
      default: ({ name, ...props }: NamedIconProps) => {
        const Icon = icons[name]
        return <Icon {...props} />
      },
    }
  })
}

// shortcut: each library loads whole, in its own chunk, once it's picked. Fine for docs; a
// generated map of the icons in use would trim it.
const libraries: Record<IconLibraryName, ComponentType<NamedIconProps>> = {
  lucide: byName(() => import("lucide-react")),
  tabler: byName(() => import("@tabler/icons-react")),
  phosphor: byName(() => import("@phosphor-icons/react")),
  remixicon: byName(() => import("@remixicon/react")),
  hugeicons: lazy(async () => {
    const [{ HugeiconsIcon }, icons] = await Promise.all([
      import("@hugeicons/react"),
      import("@hugeicons/core-free-icons"),
    ])
    return {
      default: ({ name, strokeWidth = 2, ...props }: NamedIconProps) => (
        <HugeiconsIcon
          icon={icons[name as keyof typeof icons] as IconSvgElement}
          strokeWidth={Number(strokeWidth)}
          {...props}
        />
      ),
    }
  }),
}

export function IconPlaceholder({
  lucide,
  tabler,
  hugeicons,
  phosphor,
  remixicon,
  ...props
}: IconProps & {
  lucide: keyof typeof Lucide
  tabler: keyof typeof Tabler
  hugeicons: keyof typeof Hugeicons
  phosphor: keyof typeof Phosphor
  remixicon: keyof typeof Remix
}) {
  const library = useIconLibrary()
  const Icon = libraries[library]
  const name = { lucide, tabler, hugeicons, phosphor, remixicon }[library]

  return (
    <Suspense
      fallback={<svg aria-hidden="true" width="24" height="24" {...props} />}
    >
      <Icon name={name} {...props} />
    </Suspense>
  )
}
