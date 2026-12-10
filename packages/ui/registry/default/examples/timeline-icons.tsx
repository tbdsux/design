import { IconPlaceholder } from "@/components/icon-placeholder"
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

export default function TimelineIcons() {
  return (
    <Timeline
      activeIndex={1}
      className="max-w-sm [--timeline-dot-size:--spacing(7)]"
    >
      <TimelineItem>
        <TimelineDot>
          <IconPlaceholder
            lucide="CheckIcon"
            tabler="IconCheck"
            hugeicons="Tick02Icon"
            phosphor="CheckIcon"
            remixicon="RiCheckLine"
            className="size-3.5"
          />
        </TimelineDot>
        <TimelineConnector />
        <TimelineContent>
          <TimelineHeader>
            <TimelineTime dateTime="2026-12-09">Dec 9</TimelineTime>
            <TimelineTitle>Pull request opened</TimelineTitle>
          </TimelineHeader>
          <TimelineDescription>Adds a timeline component.</TimelineDescription>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineDot>
          <IconPlaceholder
            lucide="EyeIcon"
            tabler="IconEye"
            hugeicons="ViewIcon"
            phosphor="EyeIcon"
            remixicon="RiEyeLine"
            className="size-3.5"
          />
        </TimelineDot>
        <TimelineConnector />
        <TimelineContent>
          <TimelineHeader>
            <TimelineTime dateTime="2026-12-10">Dec 10</TimelineTime>
            <TimelineTitle>In review</TimelineTitle>
          </TimelineHeader>
          <TimelineDescription>Two reviewers requested.</TimelineDescription>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineDot>
          <IconPlaceholder
            lucide="GitMergeIcon"
            tabler="IconGitMerge"
            hugeicons="GitMergeIcon"
            phosphor="GitMergeIcon"
            remixicon="RiGitMergeLine"
            className="size-3.5"
          />
        </TimelineDot>
        <TimelineConnector />
        <TimelineContent>
          <TimelineHeader>
            <TimelineTitle>Merge</TimelineTitle>
          </TimelineHeader>
          <TimelineDescription>Waiting on approvals.</TimelineDescription>
        </TimelineContent>
      </TimelineItem>
    </Timeline>
  )
}
