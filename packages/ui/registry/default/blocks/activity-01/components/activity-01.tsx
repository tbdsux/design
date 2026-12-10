import { Avatar, AvatarFallback } from "@/registry/default/ui/avatar"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card"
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

const events = [
  {
    who: "Grace Hopper",
    initials: "GH",
    action: "deployed to production",
    detail: "Release 2.4.0 is live for all users.",
    time: "2026-12-11T09:42",
    ago: "12 min ago",
  },
  {
    who: "Alan Turing",
    initials: "AT",
    action: "approved the pull request",
    detail: "“Add usage-based billing” is ready to merge.",
    time: "2026-12-11T08:15",
    ago: "2 h ago",
  },
  {
    who: "Ada Lovelace",
    initials: "AL",
    action: "commented on an issue",
    detail: "“The export times out above 10k rows.”",
    time: "2026-12-10T17:03",
    ago: "Yesterday",
  },
  {
    who: "Katherine Johnson",
    initials: "KJ",
    action: "joined the workspace",
    detail: "Invited by Ada Lovelace as an editor.",
    time: "2026-12-10T11:20",
    ago: "Yesterday",
  },
]

export function Activity01() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-lg">Activity</CardTitle>
        <CardDescription>What your team did recently.</CardDescription>
      </CardHeader>
      <CardContent>
        <Timeline className="[--timeline-dot-size:--spacing(8)]">
          {events.map((event) => (
            <TimelineItem key={event.time}>
              <TimelineDot className="border-0 p-0">
                <Avatar>
                  <AvatarFallback>{event.initials}</AvatarFallback>
                </Avatar>
              </TimelineDot>
              <TimelineConnector />
              <TimelineContent>
                <TimelineHeader>
                  <TimelineTime dateTime={event.time}>{event.ago}</TimelineTime>
                  <TimelineTitle className="font-normal">
                    <span className="font-medium">{event.who}</span>{" "}
                    {event.action}
                  </TimelineTitle>
                </TimelineHeader>
                <TimelineDescription>{event.detail}</TimelineDescription>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </CardContent>
    </Card>
  )
}
