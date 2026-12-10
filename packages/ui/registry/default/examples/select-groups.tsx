import * as React from "react"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select"

const timezones = [
  {
    label: "North America",
    items: [
      { label: "Eastern Time (ET)", value: "America/New_York" },
      { label: "Central Time (CT)", value: "America/Chicago" },
      { label: "Mountain Time (MT)", value: "America/Denver" },
      { label: "Pacific Time (PT)", value: "America/Los_Angeles" },
    ],
  },
  {
    label: "Europe",
    items: [
      { label: "Greenwich Mean Time (GMT)", value: "Europe/London" },
      { label: "Central European Time (CET)", value: "Europe/Paris" },
      { label: "Eastern European Time (EET)", value: "Europe/Athens" },
    ],
  },
  {
    label: "Asia",
    items: [
      { label: "India Standard Time (IST)", value: "Asia/Kolkata" },
      { label: "China Standard Time (CST)", value: "Asia/Shanghai" },
      { label: "Japan Standard Time (JST)", value: "Asia/Tokyo" },
    ],
  },
]

export default function SelectGroups() {
  return (
    <Select items={timezones.flatMap((group) => group.items)}>
      <SelectTrigger className="w-64" aria-label="Timezone">
        <SelectValue placeholder="Select a timezone" />
      </SelectTrigger>
      <SelectContent className="max-h-72">
        {timezones.map((group, index) => (
          <React.Fragment key={group.label}>
            {index > 0 && <SelectSeparator />}
            <SelectGroup>
              <SelectLabel>{group.label}</SelectLabel>
              {group.items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </React.Fragment>
        ))}
      </SelectContent>
    </Select>
  )
}
