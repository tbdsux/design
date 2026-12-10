"use client"

import { Area, AreaChart } from "@/components/charts/area-chart"
import { Grid } from "@/components/charts/grid"
import { ChartTooltip } from "@/components/charts/tooltip"
import { XAxis } from "@/components/charts/x-axis"

// Bklit charts are time series: the x value is a Date in the `date` key.
const chartData = [
  { date: new Date(2024, 0, 1), desktop: 186 },
  { date: new Date(2024, 1, 1), desktop: 305 },
  { date: new Date(2024, 2, 1), desktop: 237 },
  { date: new Date(2024, 3, 1), desktop: 73 },
  { date: new Date(2024, 4, 1), desktop: 209 },
  { date: new Date(2024, 5, 1), desktop: 214 },
]

export function ChartBklit() {
  return (
    <AreaChart data={chartData} className="w-full">
      <Grid horizontal />
      <Area dataKey="desktop" fill="var(--chart-2)" />
      <XAxis />
      <ChartTooltip
        rows={(point) => [
          {
            color: "var(--chart-2)",
            label: "Desktop",
            value: point.desktop as number,
          },
        ]}
      />
    </AreaChart>
  )
}
