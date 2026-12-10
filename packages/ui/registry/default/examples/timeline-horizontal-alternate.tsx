import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineHeader,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from "@/registry/default/ui/timeline"

const milestones = [
  { date: "2026-01", label: "Jan", title: "Seed round" },
  { date: "2026-04", label: "Apr", title: "First hire" },
  { date: "2026-07", label: "Jul", title: "Private beta" },
  { date: "2026-10", label: "Oct", title: "Public launch" },
  { date: "2027-01", label: "Jan", title: "Series A" },
]

export default function TimelineHorizontalAlternate() {
  return (
    <Timeline orientation="horizontal" variant="alternate" activeIndex={3}>
      {milestones.map((milestone) => (
        <TimelineItem key={milestone.title}>
          <TimelineDot />
          <TimelineConnector />
          <TimelineContent>
            <TimelineHeader>
              <TimelineTime dateTime={milestone.date}>
                {milestone.label}
              </TimelineTime>
              <TimelineTitle>{milestone.title}</TimelineTitle>
            </TimelineHeader>
          </TimelineContent>
        </TimelineItem>
      ))}
    </Timeline>
  )
}
