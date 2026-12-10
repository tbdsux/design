import { DatePicker } from "@/registry/default/ui/date-picker"
import { Label } from "@/registry/default/ui/label"

export default function DatePickerWidth() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="date-picker-width">Event date</Label>
      <DatePicker id="date-picker-width" className="w-full" />
    </div>
  )
}
