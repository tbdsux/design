"use client"

import { areaY, defineChart, lineY } from "@tanstack/charts"
import { Chart } from "@tanstack/charts/react"
import { scaleLinear } from "@tanstack/charts/scales/linear"
import { scalePoint } from "@tanstack/charts/scales/point"
import { tooltip } from "@tanstack/charts/tooltip"

const chartData = [
  { month: "January", desktop: 186 },
  { month: "February", desktop: 305 },
  { month: "March", desktop: 237 },
  { month: "April", desktop: 73 },
  { month: "May", desktop: 209 },
  { month: "June", desktop: 214 },
]

// Built once at module level: it captures no props, so it never needs memoizing.
const chart = defineChart({
  marks: [
    areaY(chartData, { x: "month", y: "desktop", fillOpacity: 0.4 }),
    lineY(chartData, { x: "month", y: "desktop", strokeWidth: 2 }),
  ],
  scales: {
    x: {
      scale: () => scalePoint<string>().padding(0.1),
      axis: {
        line: false,
        ticks: { size: 0, format: (value) => String(value).slice(0, 3) },
      },
    },
    y: { scale: scaleLinear, nice: true, grid: true, axis: false },
  },
  focus: "group-x",
  tooltip: {
    use: tooltip,
    items: [
      { channel: "x", label: "Month" },
      { channel: "y", label: "Desktop" },
    ],
  },
})

export function ChartTanstack() {
  return (
    // TanStack Charts paints with currentColor and --ts-chart-* tokens, so map them to the theme here.
    <div className="w-full text-xs text-muted-foreground [--ts-chart-1:var(--chart-2)] [--ts-chart-tooltip-background:var(--popover)] [--ts-chart-tooltip-border-radius:var(--radius)] [--ts-chart-tooltip-border:1px_solid_var(--border)] [--ts-chart-tooltip-color:var(--popover-foreground)]">
      <Chart
        definition={chart}
        aspectRatio={16 / 9}
        initialWidth={640}
        ariaLabel="Desktop visitors by month"
      />
    </div>
  )
}
