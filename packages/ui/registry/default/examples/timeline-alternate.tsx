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

const releases = [
  {
    date: "2026-11-03",
    label: "Nov 3",
    title: "Right-to-left support",
    description: "Wrap your app in a direction provider to flip it.",
  },
  {
    date: "2026-11-28",
    label: "Nov 28",
    title: "Base UI 1.9",
    description: "Every component uses the new data attributes.",
  },
  {
    date: "2026-12-11",
    label: "Dec 11",
    title: "Version 2.4",
    description: "Adds number fields, meters and toolbars.",
  },
  {
    date: "2027-01-15",
    label: "Jan 15",
    title: "Version 2.5",
    description: "Charts move to the new renderer.",
  },
]

export default function TimelineAlternate() {
  return (
    <Timeline variant="alternate" activeIndex={2} className="max-w-lg">
      {releases.map((release) => (
        <TimelineItem key={release.title}>
          <TimelineDot />
          <TimelineConnector />
          <TimelineContent>
            <TimelineHeader>
              <TimelineTime dateTime={release.date}>
                {release.label}
              </TimelineTime>
              <TimelineTitle>{release.title}</TimelineTitle>
            </TimelineHeader>
            <TimelineDescription>{release.description}</TimelineDescription>
          </TimelineContent>
        </TimelineItem>
      ))}
    </Timeline>
  )
}
