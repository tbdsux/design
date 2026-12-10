import {
  CardAction,
  CardDescription,
  CardHeader,
} from "@/registry/default/ui/card"
import {
  StatCard,
  StatCardChange,
  StatCardValue,
} from "@/registry/default/ui/stat-card"

const stats = [
  { label: "Active users", value: 8412, change: 0.123 },
  { label: "Churn rate", value: 0.031, change: -0.004, percent: true },
  { label: "Open tickets", value: 27, change: 0 },
]

export default function StatCardGrid() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-3">
      {stats.map((stat) => (
        <StatCard key={stat.label} size="sm">
          <CardHeader>
            <CardDescription>{stat.label}</CardDescription>
            <StatCardValue
              value={stat.value}
              format={
                stat.percent
                  ? { style: "percent", maximumFractionDigits: 1 }
                  : undefined
              }
              locales="en-US"
            />
            <CardAction>
              <StatCardChange value={stat.change} locales="en-US" />
            </CardAction>
          </CardHeader>
        </StatCard>
      ))}
    </div>
  )
}
