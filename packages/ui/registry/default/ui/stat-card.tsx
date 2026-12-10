"use client"

import * as React from "react"
import NumberFlow from "@number-flow/react"
import { cn } from "cn"
import { Area, AreaChart } from "recharts"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Badge } from "@/registry/default/ui/badge"
import { Card } from "@/registry/default/ui/card"
import { ChartContainer } from "@/registry/default/ui/chart"

function StatCard(props: React.ComponentProps<typeof Card>) {
  return <Card data-slot="stat-card" {...props} />
}

// Rolls each digit to the new value. Turns into a plain swap under reduced motion.
function StatCardValue({
  className,
  ...props
}: React.ComponentProps<typeof NumberFlow>) {
  return (
    <div
      data-slot="stat-card-value"
      className={cn(
        "font-heading text-2xl leading-tight font-semibold tabular-nums",
        className
      )}
    >
      <NumberFlow {...props} />
    </div>
  )
}

// `value` is a fraction: 0.24 shows +24%, -0.05 shows -5%.
function StatCardChange({
  value,
  locales,
  format = {
    style: "percent",
    maximumFractionDigits: 1,
    signDisplay: "exceptZero",
  },
  className,
  ...props
}: Omit<React.ComponentProps<typeof Badge>, "children"> & {
  value: number
  locales?: Intl.LocalesArgument
  format?: Intl.NumberFormatOptions
}) {
  const trend = value > 0 ? "up" : value < 0 ? "down" : "flat"

  return (
    <Badge
      data-slot="stat-card-change"
      data-trend={trend}
      variant="secondary"
      tone={
        trend === "up"
          ? "success"
          : trend === "down"
            ? "destructive"
            : "neutral"
      }
      className={cn("tabular-nums", className)}
      {...props}
    >
      {trend === "up" && (
        <IconPlaceholder
          lucide="TrendingUpIcon"
          tabler="IconTrendingUp"
          hugeicons="ChartIncreaseIcon"
          phosphor="TrendUpIcon"
          remixicon="RiArrowRightUpLine"
          aria-hidden="true"
        />
      )}
      {trend === "down" && (
        <IconPlaceholder
          lucide="TrendingDownIcon"
          tabler="IconTrendingDown"
          hugeicons="ChartDecreaseIcon"
          phosphor="TrendDownIcon"
          remixicon="RiArrowRightDownLine"
          aria-hidden="true"
        />
      )}
      {new Intl.NumberFormat(locales, format).format(value)}
    </Badge>
  )
}

// A line with no axes. With an `aria-label` it is an image; without, screen
// readers skip it, so the value next to it carries the meaning.
function StatCardSparkline({
  data,
  color = "var(--chart-2)",
  className,
  ...props
}: Omit<React.ComponentProps<typeof ChartContainer>, "children" | "config"> & {
  data: number[]
  color?: string
}) {
  const points = data.map((value, index) => ({ index, value }))

  return (
    <ChartContainer
      data-slot="stat-card-sparkline"
      config={{ value: { color } }}
      role={props["aria-label"] ? "img" : undefined}
      aria-hidden={props["aria-label"] ? undefined : true}
      className={cn("aspect-auto h-16 w-full", className)}
      {...props}
    >
      <AreaChart
        data={points}
        margin={{ top: 4, right: 0, bottom: 0, left: 0 }}
        accessibilityLayer={false}
      >
        <Area
          dataKey="value"
          type="monotone"
          stroke="var(--color-value)"
          strokeWidth={2}
          fill="var(--color-value)"
          fillOpacity={0.15}
          isAnimationActive={false}
        />
      </AreaChart>
    </ChartContainer>
  )
}

export { StatCard, StatCardValue, StatCardChange, StatCardSparkline }
