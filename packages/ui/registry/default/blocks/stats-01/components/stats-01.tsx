import {
  CardAction,
  CardDescription,
  CardHeader,
  CardMedia,
} from "@/registry/default/ui/card"
import {
  StatCard,
  StatCardChange,
  StatCardSparkline,
  StatCardValue,
} from "@/registry/default/ui/stat-card"

const stats = [
  {
    label: "Revenue",
    value: 45231,
    format: { style: "currency", currency: "USD", maximumFractionDigits: 0 },
    change: 0.201,
    trend: [28, 31, 30, 34, 33, 38, 36, 40, 42, 41, 44, 45],
  },
  {
    label: "Subscriptions",
    value: 2350,
    change: 0.18,
    trend: [
      1600, 1700, 1750, 1820, 1900, 1950, 2050, 2100, 2180, 2240, 2300, 2350,
    ],
  },
  {
    label: "Active now",
    value: 573,
    change: 0.04,
    trend: [480, 520, 610, 590, 540, 560, 600, 580, 550, 570, 560, 573],
  },
  {
    label: "Churn rate",
    value: 0.021,
    format: { style: "percent", maximumFractionDigits: 1 },
    change: -0.12,
    goodWhenDown: true,
    trend: [3.1, 3, 2.9, 2.8, 2.8, 2.6, 2.5, 2.4, 2.3, 2.2, 2.2, 2.1],
  },
] satisfies {
  label: string
  value: number
  format?: Intl.NumberFormatOptions
  change: number
  goodWhenDown?: boolean
  trend: number[]
}[]

export function Stats01() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <StatCard key={stat.label}>
          <CardHeader>
            <CardDescription>{stat.label}</CardDescription>
            <StatCardValue
              value={stat.value}
              format={stat.format}
              locales="en-US"
            />
            <CardAction>
              <StatCardChange
                value={stat.change}
                locales="en-US"
                // Falling churn is good news, so it shows green, not red.
                {...(stat.goodWhenDown ? { tone: "success" as const } : {})}
              />
            </CardAction>
          </CardHeader>
          <CardMedia>
            <StatCardSparkline data={stat.trend} />
          </CardMedia>
        </StatCard>
      ))}
    </div>
  )
}
