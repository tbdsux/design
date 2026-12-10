import { DatePicker } from "@/registry/default/ui/date-picker"
import { Label } from "@/registry/default/ui/label"

export default function DatePickerDisabled() {
  return (
    <div className="grid gap-2">
      <Label htmlFor="date-picker-disabled-example">Invoice date</Label>
      <DatePicker
        id="date-picker-disabled-example"
        defaultValue={new Date(2026, 0, 15)}
        disabled
      />
    </div>
  )
}
