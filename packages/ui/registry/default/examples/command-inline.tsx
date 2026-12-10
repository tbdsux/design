import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/registry/default/ui/command"

export default function CommandInline() {
  return (
    <Command label="Quick actions" className="max-w-sm rounded-lg border">
      <CommandInput placeholder="Search actions..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandItem>
          <IconPlaceholder
            lucide="CalendarIcon"
            tabler="IconCalendar"
            hugeicons="Calendar01Icon"
            phosphor="CalendarIcon"
            remixicon="RiCalendarLine"
            aria-hidden="true"
          />
          Calendar
        </CommandItem>
        <CommandItem>
          <IconPlaceholder
            lucide="SmileIcon"
            tabler="IconMoodSmile"
            hugeicons="SmileIcon"
            phosphor="SmileyIcon"
            remixicon="RiEmotionLine"
            aria-hidden="true"
          />
          Search emoji
        </CommandItem>
        <CommandItem>
          <IconPlaceholder
            lucide="CalculatorIcon"
            tabler="IconCalculator"
            hugeicons="CalculatorIcon"
            phosphor="CalculatorIcon"
            remixicon="RiCalculatorLine"
            aria-hidden="true"
          />
          Calculator
        </CommandItem>
      </CommandList>
    </Command>
  )
}
