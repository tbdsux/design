"use client"

import * as React from "react"

import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/default/ui/segmented-control"

const links = [
  { href: "#overview", label: "Overview" },
  { href: "#activity", label: "Activity" },
  { href: "#settings", label: "Settings" },
]

export default function SegmentedControlNavigation() {
  // In an app, compare against usePathname() instead.
  const [current, setCurrent] = React.useState("#overview")

  return (
    <SegmentedControl aria-label="Project sections" render={<nav />}>
      {links.map((link) => (
        <SegmentedControlItem
          key={link.href}
          render={
            <a
              href={link.href}
              aria-current={link.href === current ? "page" : undefined}
              onClick={() => setCurrent(link.href)}
            />
          }
        >
          {link.label}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  )
}
