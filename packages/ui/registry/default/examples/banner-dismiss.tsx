"use client"

import * as React from "react"

import { Banner, BannerClose } from "@/registry/default/ui/banner"
import { Button } from "@/registry/default/ui/button"

export default function BannerDismiss() {
  const [dismissed, setDismissed] = React.useState(false)

  return dismissed ? (
    <Button variant="outline" size="sm" onClick={() => setDismissed(false)}>
      Show the banner again
    </Button>
  ) : (
    <Banner className="rounded-lg" onDismiss={() => setDismissed(true)}>
      <p>We use cookies only to keep you signed in.</p>
      <BannerClose />
    </Banner>
  )
}
