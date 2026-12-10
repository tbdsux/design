"use client"

import { EChartsAreaChart } from "@/components/evilcharts/charts/echarts-area-chart"
import { type ChartConfig } from "@/components/evilcharts/ui/echarts-chart"

const chartData = [
  { month: "January", desktop: 186 },
  { month: "February", desktop: 305 },
  { month: "March", desktop: 237 },
  { month: "April", desktop: 73 },
  { month: "May", desktop: 209 },
  { month: "June", desktop: 214 },
]

const chartConfig = {
  desktop: {
    label: "Desktop",
    colors: { light: ["var(--chart-2)"], dark: ["var(--chart-2)"] },
  },
} satisfies ChartConfig

export function ChartEcharts() {
  return (
    <EChartsAreaChart
      data={chartData}
      config={chartConfig}
      curveType="natural"
      className="aspect-video w-full"
    >
      <EChartsAreaChart.Grid />
      <EChartsAreaChart.XAxis
        dataKey="month"
        tickFormatter={(value) => value.slice(0, 3)}
      />
      <EChartsAreaChart.Tooltip />
      <EChartsAreaChart.Area dataKey="desktop" />
    </EChartsAreaChart>
  )
}
