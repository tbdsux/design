"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Badge } from "@/registry/default/ui/badge"
import { Bubble, BubbleContent } from "@/registry/default/ui/bubble"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card"
import {
  InputGroupAddon,
  InputGroupButton,
} from "@/registry/default/ui/input-group"
import { Message, MessageContent } from "@/registry/default/ui/message"
import {
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/registry/default/ui/prompt-input"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/default/ui/segmented-control"
import {
  StatCard,
  StatCardChange,
  StatCardValue,
} from "@/registry/default/ui/stat-card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/default/ui/table"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceLine,
  TraceTitle,
} from "@/registry/default/ui/trace"

const densities = ["compact", "default", "comfortable"] as const
type Density = (typeof densities)[number]

// Rising errors and falling latency are good and bad news, so those cards set their own tone.
const stats = [
  {
    label: "Requests",
    value: 1240000,
    change: 0.082,
    format: { notation: "compact" },
  },
  {
    label: "Error rate",
    value: 0.012,
    change: 0.009,
    format: { style: "percent", maximumFractionDigits: 1 },
    tone: "destructive",
  },
  {
    label: "p95 latency",
    value: 182,
    change: -0.06,
    format: { style: "unit", unit: "millisecond", unitDisplay: "short" },
    tone: "success",
  },
] as const

const deploys = [
  {
    commit: "Add a cache key to the build",
    branch: "main",
    time: "10:04",
    status: "Ready",
    tone: "success",
  },
  {
    commit: "Retry failed webhooks",
    branch: "fix/retry",
    time: "09:12",
    status: "Failed",
    tone: "destructive",
  },
  {
    commit: "Raise the API rate limit",
    branch: "main",
    time: "08:47",
    status: "Rolled back",
    tone: "warning",
  },
  {
    commit: "Update pricing copy",
    branch: "pricing",
    time: "08:30",
    status: "Building",
    tone: "info",
  },
] as const

export function LandingDemo() {
  const [density, setDensity] = React.useState<Density>("default")
  const [prompt, setPrompt] = React.useState("")

  return (
    <div className="flex flex-col gap-4 rounded-2xl border bg-muted/40 p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <p className="text-sm text-muted-foreground">
          These are the real components. Change the density and all of them
          reflow.
        </p>
        <SegmentedControl
          size="sm"
          aria-label="Density"
          render={
            <RadioGroupPrimitive
              value={density}
              onValueChange={(value) => setDensity(value as Density)}
            />
          }
        >
          {densities.map((value) => (
            <SegmentedControlItem
              key={value}
              className="capitalize"
              render={<RadioPrimitive.Root value={value} />}
            >
              {value}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>

      <div
        data-density={density}
        className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_22rem]"
      >
        <div className="flex min-w-0 flex-col gap-3">
          <div className="grid gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <StatCard key={stat.label} size="sm">
                <CardHeader>
                  <CardDescription>{stat.label}</CardDescription>
                  <StatCardValue
                    value={stat.value}
                    format={stat.format}
                    locales="en-US"
                  />
                  <CardAction>
                    {/* Only override the tone when set: undefined would clear the trend's own tone. */}
                    <StatCardChange
                      value={stat.change}
                      locales="en-US"
                      {...("tone" in stat && { tone: stat.tone })}
                    />
                  </CardAction>
                </CardHeader>
              </StatCard>
            ))}
          </div>

          <Card size="sm" className="flex-1 pb-0">
            <CardHeader>
              <CardTitle>Deploys today</CardTitle>
            </CardHeader>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="ps-(--card-spacing)">Commit</TableHead>
                  <TableHead className="max-sm:hidden">Branch</TableHead>
                  <TableHead className="max-sm:hidden">Started</TableHead>
                  <TableHead className="pe-(--card-spacing) text-end">
                    Status
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {deploys.map((deploy) => (
                  <TableRow key={deploy.commit}>
                    <TableCell className="ps-(--card-spacing) font-medium whitespace-normal">
                      {deploy.commit}
                    </TableCell>
                    <TableCell className="text-muted-foreground max-sm:hidden">
                      {deploy.branch}
                    </TableCell>
                    <TableCell className="text-muted-foreground tabular-nums max-sm:hidden">
                      {deploy.time}
                    </TableCell>
                    <TableCell className="pe-(--card-spacing) text-end">
                      <Badge tone={deploy.tone}>{deploy.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>

        <Card size="sm">
          <CardHeader>
            <CardTitle>Assistant</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col gap-4">
            <Message align="end">
              <MessageContent>
                <Bubble>
                  <BubbleContent>
                    Why did errors go up this morning?
                  </BubbleContent>
                </Bubble>
              </MessageContent>
            </Message>
            <TraceCollapsible>
              <TraceCollapsibleTrigger>
                <TraceLine>
                  <TraceTitle>Checked 3 deploys and the error log</TraceTitle>
                </TraceLine>
              </TraceCollapsibleTrigger>
              <TraceCollapsibleContent>
                <Trace>
                  <TraceLine>
                    <TraceTitle>Read the deploy log for fix/retry</TraceTitle>
                    <TraceDescription>Health check failed</TraceDescription>
                  </TraceLine>
                  <TraceLine>
                    <TraceTitle>
                      Compared errors before and after 09:12
                    </TraceTitle>
                    <TraceDescription>0.3% to 1.2%</TraceDescription>
                  </TraceLine>
                </Trace>
              </TraceCollapsibleContent>
            </TraceCollapsible>
            <Message>
              <MessageContent>
                <Bubble variant="muted">
                  <BubbleContent>
                    The fix/retry deploy at 09:12 failed its health check, so
                    traffic stayed on the build with the retry bug. Errors rose
                    from 0.3% to 1.2% over the next hour.
                  </BubbleContent>
                </Bubble>
              </MessageContent>
            </Message>
            <PromptInput
              className="mt-auto"
              onSubmit={(event) => {
                event.preventDefault()
                setPrompt("")
              }}
            >
              <PromptInputTextarea
                value={prompt}
                onChange={(event) => setPrompt(event.target.value)}
                placeholder="Ask about this dashboard"
                aria-label="Message"
              />
              <InputGroupAddon align="block-end">
                <InputGroupButton
                  variant="outline"
                  size="icon-sm"
                  className="rounded-full"
                  aria-label="Add files"
                >
                  <IconPlaceholder
                    lucide="PlusIcon"
                    tabler="IconPlus"
                    hugeicons="PlusSignIcon"
                    phosphor="PlusIcon"
                    remixicon="RiAddLine"
                    aria-hidden="true"
                  />
                </InputGroupButton>
                <PromptInputSubmit disabled={!prompt.trim()} />
              </InputGroupAddon>
            </PromptInput>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
