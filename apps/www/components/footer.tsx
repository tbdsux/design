import { SiteExtras } from "@/components/site-extras"

const link =
  "font-medium text-foreground underline-offset-4 hover:underline"

export function Footer() {
  return (
    <footer className="border-t">
      {/* pr-20 keeps the links clear of the fixed Customize theme button. */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 py-8 pr-20 pl-6 text-sm text-muted-foreground">
        <p>
          Built on the work of{" "}
          <a href="https://ui.shadcn.com" className={link}>
            shadcn/ui
          </a>
          ,{" "}
          <a href="https://coss.com/ui" className={link}>
            coss ui
          </a>{" "}
          and{" "}
          <a href="https://diceui.com" className={link}>
            Dice UI
          </a>
          .
        </p>
        <a href="https://github.com/tbdsux/design" className={link}>
          GitHub
        </a>
      </div>
      <SiteExtras />
    </footer>
  )
}
