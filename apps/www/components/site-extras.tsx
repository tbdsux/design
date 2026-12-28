"use client"

import { ThemeCustomizer } from "@/components/theme-customizer"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/registry/default/ui/sonner"
import { Toaster as BaseToaster } from "@/registry/default/ui/toast"

// Mounted once per page, so examples on the same page don't each show every toast.
export function SiteExtras() {
  return (
    <ThemeProvider>
      <Toaster />
      <BaseToaster />
      <ThemeCustomizer />
    </ThemeProvider>
  )
}
