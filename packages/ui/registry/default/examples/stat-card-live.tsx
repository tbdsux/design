"use client"

import * as React from "react"

import { Button } from "@/registry/default/ui/button"
import {
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardMedia,
} from "@/registry/default/ui/card"
import {
  StatCard,
  StatCardChange,
  StatCardSparkline,
  StatCardValue,
} from "@/registry/default/ui/stat-card"

export default function StatCardLive() {
  const [visits, setVisits] = React.useState([320, 340, 310, 380, 360, 410])
  const last = visits[visits.length - 1]
  const previous = visits[visits.length - 2]

  return (
    <StatCard className="w-full max-w-xs">
      <CardHeader>
        <CardDescription>Visitors right now</CardDescription>
        <StatCardValue value={last} locales="en-US" />
        <CardAction>
          <StatCardChange
            value={(last - previous) / previous}
            locales="en-US"
          />
        </CardAction>
      </CardHeader>
      <CardMedia>
        <StatCardSparkline data={visits} color="var(--chart-3)" />
      </CardMedia>
      <CardFooter>
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            setVisits((v) => [
              ...v.slice(1),
              Math.round(last * (0.85 + Math.random() * 0.3)),
            ])
          }
        >
          Refresh
        </Button>
      </CardFooter>
    </StatCard>
  )
}
