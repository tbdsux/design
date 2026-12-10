"use client"

import {
  Combobox,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
} from "@/registry/default/ui/combobox"

const timezones = [
  {
    value: "Americas",
    items: ["New York (GMT-5)", "Chicago (GMT-6)", "Los Angeles (GMT-8)"],
  },
  {
    value: "Europe",
    items: ["London (GMT+0)", "Paris (GMT+1)", "Athens (GMT+2)"],
  },
  {
    value: "Asia",
    items: ["Mumbai (GMT+5:30)", "Shanghai (GMT+8)", "Tokyo (GMT+9)"],
  },
]

export default function ComboboxGroups() {
  return (
    <Combobox items={timezones}>
      <ComboboxInput placeholder="Select a timezone" aria-label="Timezone" />
      <ComboboxContent>
        <ComboboxEmpty>No timezone found.</ComboboxEmpty>
        <ComboboxList>
          {(group: (typeof timezones)[number]) => (
            <ComboboxGroup key={group.value} items={group.items}>
              <ComboboxLabel>{group.value}</ComboboxLabel>
              <ComboboxCollection>
                {(item: string) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxCollection>
            </ComboboxGroup>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
