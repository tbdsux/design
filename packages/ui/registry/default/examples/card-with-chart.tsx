import { Badge } from "@/registry/default/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardMedia,
  CardTitle,
} from "@/registry/default/ui/card"

const revenue = [12, 18, 15, 22, 19, 27, 24, 31, 29, 36, 33, 41]

// Plots into a 100×40 box. The SVG stretches to the card width.
const max = Math.max(...revenue)
const line = revenue
  .map((v, i) => `${(i / (revenue.length - 1)) * 100},${40 - (v / max) * 36}`)
  .join(" L")

export default function CardWithChart() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardDescription>Revenue this year</CardDescription>
        <CardTitle className="text-2xl tabular-nums">$41,200</CardTitle>
        <CardAction>
          <Badge variant="outline">+24%</Badge>
        </CardAction>
      </CardHeader>
      <CardMedia>
        <svg
          viewBox="0 0 100 40"
          preserveAspectRatio="none"
          role="img"
          aria-label="Monthly revenue rose from $12k in January to $41k in December."
          className="block h-24 w-full"
        >
          <path d={`M0,40 L${line} L100,40 Z`} className="fill-chart-2/15" />
          <path
            d={`M${line}`}
            vectorEffect="non-scaling-stroke"
            className="fill-none stroke-chart-2 stroke-2"
          />
        </svg>
      </CardMedia>
    </Card>
  )
}
