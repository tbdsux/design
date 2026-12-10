"use client"

import { useSyncExternalStore, type ComponentProps } from "react"

import {
  InstallSnippet,
  type PackageManager,
} from "@/registry/default/ui/install-snippet"

// One saved choice, so picking pnpm on one snippet switches every snippet, on every page.
const storageKey = "package-manager"
const managers: PackageManager[] = ["npm", "pnpm", "yarn", "bun"]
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
  listeners.forEach((listener) => listener())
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
