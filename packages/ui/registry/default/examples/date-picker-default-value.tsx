import { DatePicker } from "@/registry/default/ui/date-picker"
import { Label } from "@/registry/default/ui/label"

export default function DatePickerDefaultValue() {
  return (
    <div className="grid gap-2">
      <Label htmlFor="date-picker-default">Start date</Label>
      <DatePicker
        id="date-picker-default"
        defaultValue={new Date(2026, 5, 1)}
      />
    </div>
  )
}
