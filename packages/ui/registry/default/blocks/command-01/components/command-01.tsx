"use client"

import { Fragment, useEffect, useState } from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Button } from "@/registry/default/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/registry/default/ui/command"
import { Kbd, KbdGroup } from "@/registry/default/ui/kbd"

const groups = [
  {
    heading: "Go to",
    items: [
      {
        label: "Dashboard",
        shortcut: "G D",
        icon: (
          <IconPlaceholder
            lucide="LayoutDashboardIcon"
            tabler="IconLayoutDashboard"
            hugeicons="DashboardSquare01Icon"
            phosphor="SquaresFourIcon"
            remixicon="RiDashboardLine"
            aria-hidden="true"
          />
        ),
      },
      {
        label: "Projects",
        shortcut: "G P",
        icon: (
          <IconPlaceholder
            lucide="FolderIcon"
            tabler="IconFolder"
            hugeicons="Folder01Icon"
            phosphor="FolderIcon"
            remixicon="RiFolderLine"
            aria-hidden="true"
          />
        ),
      },
      {
        label: "Settings",
        shortcut: "G S",
        icon: (
          <IconPlaceholder
            lucide="SettingsIcon"
            tabler="IconSettings"
            hugeicons="Settings01Icon"
            phosphor="GearIcon"
            remixicon="RiSettings3Line"
            aria-hidden="true"
          />
        ),
      },
    ],
  },
  {
    heading: "Actions",
    items: [
      {
        label: "New project",
        shortcut: "C",
        icon: (
          <IconPlaceholder
            lucide="PlusIcon"
            tabler="IconPlus"
            hugeicons="PlusSignIcon"
            phosphor="PlusIcon"
            remixicon="RiAddLine"
            aria-hidden="true"
          />
        ),
      },
      {
        label: "Invite people",
        shortcut: "I",
        icon: (
          <IconPlaceholder
            lucide="UserPlusIcon"
            tabler="IconUserPlus"
            hugeicons="UserAdd01Icon"
            phosphor="UserPlusIcon"
            remixicon="RiUserAddLine"
            aria-hidden="true"
          />
        ),
      },
      {
        label: "Switch theme",
        shortcut: "T",
        icon: (
          <IconPlaceholder
            lucide="SunMoonIcon"
            tabler="IconSunMoon"
            hugeicons="Sun01Icon"
            phosphor="SunIcon"
            remixicon="RiSunLine"
            aria-hidden="true"
          />
        ),
      },
    ],
  },
]

export function Command01() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      // Skip a ⌘K another listener already handled, e.g. a site-wide search.
      if (
        event.key.toLowerCase() === "k" &&
        (event.metaKey || event.ctrlKey) &&
        !event.defaultPrevented
      ) {
        event.preventDefault()
        setOpen((open) => !open)
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <>
      <Button
        variant="outline"
        className="w-full max-w-xs justify-start text-muted-foreground"
        onClick={() => setOpen(true)}
      >
        <IconPlaceholder
          lucide="SearchIcon"
          tabler="IconSearch"
          hugeicons="Search01Icon"
          phosphor="MagnifyingGlassIcon"
          remixicon="RiSearchLine"
          aria-hidden="true"
        />
        Search or jump to…
        <KbdGroup className="ms-auto">
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command>
          <CommandInput placeholder="Search or type a command…" />
          <CommandList>
            <CommandEmpty>Nothing matches.</CommandEmpty>
            {groups.map((group, index) => (
              <Fragment key={group.heading}>
                {index > 0 && <CommandSeparator />}
                <CommandGroup heading={group.heading}>
                  {group.items.map((item) => (
                    <CommandItem
                      key={item.label}
                      // Navigate or run the action here.
                      onSelect={() => setOpen(false)}
                    >
                      {item.icon}
                      {item.label}
                      <CommandShortcut>{item.shortcut}</CommandShortcut>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </Fragment>
            ))}
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}
