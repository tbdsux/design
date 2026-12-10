"use client"

import * as React from "react"

import { RelativeTime } from "@/registry/default/ui/relative-time"

const locales = ["en-US", "es", "de", "ja"]

export default function RelativeTimeFormat() {
  const [date] = React.useState(() => Date.now() - 5 * 60_000)

  return (
    <table className="text-sm">
      <thead className="text-start text-muted-foreground">
        <tr>
          <th className="pe-6 text-start font-normal">Locale</th>
          <th className="pe-6 text-start font-normal">Long</th>
          <th className="text-start font-normal">Narrow</th>
        </tr>
      </thead>
      <tbody>
        {locales.map((locale) => (
          <tr key={locale}>
            <th className="pe-6 pt-2 text-start font-mono font-normal">
              {locale}
            </th>
            <td className="pe-6 pt-2">
              <RelativeTime date={date} locale={locale} />
            </td>
            <td className="pt-2">
              <RelativeTime
                date={date}
                locale={locale}
                format={{ style: "narrow" }}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
