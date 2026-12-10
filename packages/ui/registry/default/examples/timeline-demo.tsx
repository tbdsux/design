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

const updates = [
  {
    date: "2026-12-07T09:12",
    label: "Dec 7, 9:12 AM",
    title: "Order placed",
    description: "We've sent the receipt to your email.",
  },
  {
    date: "2026-12-08T16:40",
    label: "Dec 8, 4:40 PM",
    title: "Shipped",
    description: "Picked up by the courier in Manila.",
  },
  {
    date: "2026-12-11T08:05",
    label: "Dec 11, 8:05 AM",
    title: "Out for delivery",
    description: "Arrives today before 6 PM.",
  },
  {
    date: "2026-12-11",
    label: "Today",
    title: "Delivered",
    description: "Leave a note if no one will be home.",
  },
]

export default function TimelineDemo() {
  return (
    <Timeline activeIndex={2} className="max-w-sm">
      {updates.map((update) => (
        <TimelineItem key={update.title}>
          <TimelineDot />
          <TimelineConnector />
          <TimelineContent>
            <TimelineHeader>
              <TimelineTime dateTime={update.date}>{update.label}</TimelineTime>
              <TimelineTitle>{update.title}</TimelineTitle>
            </TimelineHeader>
            <TimelineDescription>{update.description}</TimelineDescription>
          </TimelineContent>
        </TimelineItem>
      ))}
    </Timeline>
  )
}
