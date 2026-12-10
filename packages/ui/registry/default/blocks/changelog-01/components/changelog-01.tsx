import { IconPlaceholder } from "@/components/icon-placeholder"
import { Badge } from "@/registry/default/ui/badge"
import { Button } from "@/registry/default/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/default/ui/dropdown-menu"
import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDescription,
  TimelineDot,
  TimelineHeader,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from "@/registry/default/ui/timeline"

const kinds = {
  new: { label: "New", tone: "success" },
  improved: { label: "Improved", tone: "info" },
  fixed: { label: "Fixed", tone: "warning" },
} as const

const releases: {
  version: string
  date: string
  day: string
  title: string
  description: string
  changes: { kind: keyof typeof kinds; text: string }[]
}[] = [
  {
    version: "2.4.0",
    date: "2026-12-08",
    day: "December 8, 2026",
    title: "Usage-based billing",
    description:
      "Charge customers for what they use, with metered prices and live usage.",
    changes: [
      { kind: "new", text: "Metered prices with tiers and volume discounts." },
      { kind: "new", text: "A live usage chart on every customer page." },
      { kind: "improved", text: "Invoices list usage on each line item." },
      { kind: "fixed", text: "Proration was off by a day on yearly plans." },
    ],
  },
  {
    version: "2.3.0",
    date: "2026-11-17",
    day: "November 17, 2026",
    title: "Faster search",
    description: "Search runs on a new index and shows results as you type.",
    changes: [
      { kind: "improved", text: "Results appear in under 50 ms." },
      { kind: "new", text: "Filter results by author, date and project." },
      { kind: "fixed", text: "Words with accents didn't match." },
    ],
  },
  {
    version: "2.2.1",
    date: "2026-11-03",
    day: "November 3, 2026",
    title: "Export and notification fixes",
    description: "A patch release for exports and email notifications.",
    changes: [
      { kind: "fixed", text: "CSV exports timed out above 10,000 rows." },
      { kind: "fixed", text: "Some email notifications arrived twice." },
    ],
  },
]

export function Changelog01() {
  return (
    <div className="flex w-full max-w-3xl flex-col gap-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <h2 className="font-heading text-3xl font-semibold tracking-tight">
            Changelog
          </h2>
          <p className="text-muted-foreground">
            New features, improvements and fixes in Acme.
          </p>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="outline" className="self-start" />}
          >
            <IconPlaceholder
              lucide="BellIcon"
              tabler="IconBell"
              hugeicons="Notification01Icon"
              phosphor="BellIcon"
              remixicon="RiNotification3Line"
              aria-hidden="true"
              data-icon="inline-start"
            />
            Subscribe
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuItem render={<a href="#" />}>
              <IconPlaceholder
                lucide="RssIcon"
                tabler="IconRss"
                hugeicons="RssIcon"
                phosphor="RssIcon"
                remixicon="RiRssLine"
                aria-hidden="true"
              />
              RSS feed
            </DropdownMenuItem>
            <DropdownMenuItem render={<a href="#" />}>
              <IconPlaceholder
                lucide="MailIcon"
                tabler="IconMail"
                hugeicons="Mail01Icon"
                phosphor="EnvelopeIcon"
                remixicon="RiMailLine"
                aria-hidden="true"
              />
              Email updates
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <Timeline>
        {releases.map((release) => (
          <TimelineItem key={release.version}>
            <TimelineDot className="mt-0.5" />
            <TimelineConnector />
            <TimelineContent className="gap-3">
              <TimelineHeader className="gap-2">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">v{release.version}</Badge>
                  <TimelineTime dateTime={release.date}>
                    {release.day}
                  </TimelineTime>
                </div>
                <TimelineTitle render={<h3 />} className="text-base">
                  {release.title}
                </TimelineTitle>
              </TimelineHeader>
              <TimelineDescription>{release.description}</TimelineDescription>
              <ul className="flex flex-col gap-2 text-sm">
                {release.changes.map((change) => (
                  <li key={change.text} className="flex items-start gap-2">
                    <Badge
                      variant="secondary"
                      tone={kinds[change.kind].tone}
                      className="w-20"
                    >
                      {kinds[change.kind].label}
                    </Badge>
                    {change.text}
                  </li>
                ))}
              </ul>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </div>
  )
}
