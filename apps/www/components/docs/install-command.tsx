"use client"

import { useSyncExternalStore, type ComponentProps } from "react"

import {
  InstallSnippet,
  type PackageManager,
} from "@/registry/default/ui/install-snippet"

// Docpine's package manager tabs save their choice here, so picking pnpm in one
// snippet switches every snippet, on every page.
const storageKey = "docpine-tab:package-manager"
const managers: PackageManager[] = ["npm", "pnpm", "yarn", "bun"]

function subscribe(listener: () => void) {
  window.addEventListener("storage", listener)
  return () => window.removeEventListener("storage", listener)
}

// Storage throws where it's blocked, e.g. in some sandboxed iframes; the choice
// then lasts until the page reloads.
let unsaved: string | null = null

function getPackageManager(): PackageManager {
  let value = unsaved
  try {
    value = localStorage.getItem(storageKey) ?? unsaved
  } catch {}
  return managers.includes(value as PackageManager)
    ? (value as PackageManager)
    : "npm"
}

function setPackageManager(value: PackageManager) {
  unsaved = value
  try {
    localStorage.setItem(storageKey, value)
  } catch {}
  // The browser tells only other tabs.
  window.dispatchEvent(
    new StorageEvent("storage", { key: storageKey, newValue: value })
  )
}

export function InstallCommand(
  props: Pick<ComponentProps<typeof InstallSnippet>, "className"> & {
    packages: string
    command?: "install" | "run"
  }
) {
  const packageManager = useSyncExternalStore(
    subscribe,
    getPackageManager,
    () => "npm" as const
  )
  return (
    <InstallSnippet
      {...props}
      packageManager={packageManager}
      onPackageManagerChange={setPackageManager}
    />
  )
}
