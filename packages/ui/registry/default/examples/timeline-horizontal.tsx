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

const phases = [
  {
    date: "2026-10",
    label: "October",
    title: "Research",
    description: "Interviews and audit.",
  },
  {
    date: "2026-11",
    label: "November",
    title: "Design",
    description: "Wireframes and mockups.",
  },
  {
    date: "2026-12",
    label: "December",
    title: "Build",
    description: "Core features.",
  },
  {
    date: "2027-01",
    label: "January",
    title: "Launch",
    description: "Public release.",
  },
]

export default function TimelineHorizontal() {
  return (
    <Timeline orientation="horizontal" activeIndex={2}>
      {phases.map((phase) => (
        <TimelineItem key={phase.title}>
          <TimelineDot />
          <TimelineConnector />
          <TimelineContent>
            <TimelineHeader>
              <TimelineTime dateTime={phase.date}>{phase.label}</TimelineTime>
              <TimelineTitle>{phase.title}</TimelineTitle>
            </TimelineHeader>
            <TimelineDescription>{phase.description}</TimelineDescription>
          </TimelineContent>
        </TimelineItem>
      ))}
    </Timeline>
  )
}
