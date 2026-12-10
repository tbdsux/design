import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
} from "@/registry/default/ui/avatar"
import { Badge } from "@/registry/default/ui/badge"
import { buttonVariants } from "@/registry/default/ui/button"
import { Skeleton } from "@/registry/default/ui/skeleton"

const customers = ["GH", "AT", "AL", "KJ"]

export function Hero01() {
  return (
    <div className="flex w-full max-w-5xl flex-col items-center gap-12">
      <div className="flex flex-col items-center gap-6 text-center">
        <a
          href="#"
          className="inline-flex items-center gap-2 rounded-full border py-1 ps-1 pe-3 text-sm transition-colors outline-none hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <Badge>New</Badge>
          Acme 2.0 is here
          <IconPlaceholder
            lucide="ArrowRightIcon"
            tabler="IconArrowRight"
            hugeicons="ArrowRight02Icon"
            phosphor="ArrowRightIcon"
            remixicon="RiArrowRightLine"
            aria-hidden="true"
            className="size-4 text-muted-foreground"
          />
        </a>
        <h2 className="max-w-3xl font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Plan, build and ship with your whole team
        </h2>
        <p className="max-w-2xl text-lg text-pretty text-muted-foreground">
          Acme brings roadmaps, code review and releases into one workspace, so
          you spend less time switching tools and more time building.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href="#" className={buttonVariants({ size: "lg" })}>
            Start for free
          </a>
          <a
            href="#"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            Book a demo
          </a>
        </div>
        <div className="flex items-center gap-3">
          <AvatarGroup aria-hidden="true">
            {customers.map((initials) => (
              <Avatar key={initials}>
                <AvatarFallback className="text-xs">{initials}</AvatarFallback>
              </Avatar>
            ))}
          </AvatarGroup>
          <p className="text-sm text-muted-foreground">
            Trusted by 10,000+ teams
          </p>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="w-full overflow-hidden rounded-xl border bg-card shadow-sm"
      >
        <div className="flex items-center gap-1.5 border-b px-4 py-3">
          <span className="size-2.5 rounded-full bg-muted-foreground/30" />
          <span className="size-2.5 rounded-full bg-muted-foreground/30" />
          <span className="size-2.5 rounded-full bg-muted-foreground/30" />
          <Skeleton className="mx-auto h-4 w-1/3" />
        </div>
        <div className="flex gap-6 p-6">
          <div className="hidden w-40 shrink-0 flex-col gap-3 sm:flex">
            <Skeleton className="mb-3 h-6 w-24" />
            {["w-full", "w-5/6", "w-2/3", "w-3/4"].map((width) => (
              <Skeleton key={width} className={`h-4 ${width}`} />
            ))}
          </div>
          <div className="flex flex-1 flex-col gap-4">
            <Skeleton className="h-6 w-1/3" />
            <div className="grid grid-cols-3 gap-4">
              <Skeleton className="h-20" />
              <Skeleton className="h-20" />
              <Skeleton className="h-20" />
            </div>
            <Skeleton className="h-40" />
          </div>
        </div>
      </div>
    </div>
  )
}
