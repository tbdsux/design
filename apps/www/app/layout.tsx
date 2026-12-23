import type { Metadata } from "next"
import { DM_Mono, DM_Sans } from "next/font/google"
import Link from "next/link"

import "./globals.css"
import { DocsSearch } from "@/components/docs-search"
import { Logo } from "@/components/logo"
import { SiteNav } from "@/components/site-nav"
import { ThemeCustomizer } from "@/components/theme-customizer"
import { ThemeProvider, ThemeToggle } from "@/components/theme-provider"
import { registryName } from "@/lib/registry"
import { cn } from "@/lib/utils"
import { Toaster } from "@/registry/default/ui/sonner"
import { Toaster as BaseToaster } from "@/registry/default/ui/toast"

export const metadata: Metadata = {
  title: { default: registryName, template: `%s – ${registryName}` },
}

const fontSans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" })

// Restores the theme picked in ThemeCustomizer before first paint, so a reload doesn't flash the default.
const restoreTheme = `try{var c=localStorage.getItem("theme-css");if(c){var s=document.createElement("style");s.id="theme-customizer";s.textContent=c;document.head.appendChild(s)}}catch(e){}`

// DM Mono isn't a variable font, so its weights are listed.
const fontMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        fontSans.variable
      )}
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
        <ThemeProvider>
          <header className="sticky top-0 z-40 border-b bg-background">
            <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4 sm:gap-6 sm:px-6">
              <Link href="/" className="flex items-baseline gap-1.5 px-2">
                <Logo className="h-4 w-auto" />
                <span className="hidden text-muted-foreground sm:inline">
                  design
                </span>
              </Link>
              <SiteNav />
              <div className="ml-auto flex items-center gap-2">
                <DocsSearch />
                <ThemeToggle />
              </div>
            </div>
          </header>
          {children}
          <footer className="border-t">
            {/* pr-20 keeps the links clear of the fixed Customize theme button. */}
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 py-8 pr-20 pl-6 text-sm text-muted-foreground">
              <p>
                Built on the work of{" "}
                <a
                  href="https://ui.shadcn.com"
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  shadcn/ui
                </a>
                ,{" "}
                <a
                  href="https://coss.com/ui"
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  coss ui
                </a>{" "}
                and{" "}
                <a
                  href="https://diceui.com"
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  Dice UI
                </a>
                .
              </p>
              <a
                href="https://github.com/tbdsux/design"
                className="font-medium text-foreground underline-offset-4 hover:underline"
              >
                GitHub
              </a>
            </div>
          </footer>
          {/* Mounted once so examples on the same page don't each show every toast. */}
          <Toaster />
          <BaseToaster />
          <ThemeCustomizer />
        </ThemeProvider>
      </body>
    </html>
  )
}
