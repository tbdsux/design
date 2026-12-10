import { Label } from "@/registry/default/ui/label"
import { TimePicker } from "@/registry/default/ui/date-picker"

export default function DatePickerTime() {
  return (
    <div className="grid gap-2">
      <Label htmlFor="date-picker-time">Opens at</Label>
      <TimePicker id="date-picker-time" defaultValue="09:30" />
    </div>
  )
}
