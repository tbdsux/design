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

const revenue = [12, 18, 15, 22, 19, 27, 24, 31, 29, 36, 33, 41]

export default function StatCardDemo() {
  return (
    <StatCard className="w-full max-w-xs">
      <CardHeader>
        <CardDescription>Revenue</CardDescription>
        <StatCardValue
          value={41200}
          format={{
            style: "currency",
            currency: "USD",
            maximumFractionDigits: 0,
          }}
          locales="en-US"
        />
        <CardAction>
          <StatCardChange value={0.24} locales="en-US" />
        </CardAction>
      </CardHeader>
      <CardMedia>
        <StatCardSparkline
          data={revenue}
          aria-label="Monthly revenue rose from $12k in January to $41k in December."
        />
      </CardMedia>
    </StatCard>
  )
}
