import { TimePicker } from "@/registry/default/ui/date-picker"
import { Label } from "@/registry/default/ui/label"

export default function DatePickerTimeStep() {
  return (
    <div className="flex flex-wrap gap-6">
      <div className="grid gap-2">
        <Label htmlFor="date-picker-time-step-15">Pickup</Label>
        <TimePicker
          id="date-picker-time-step-15"
          step={900}
          defaultValue="14:15"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="date-picker-time-step-seconds">Alarm</Label>
        <TimePicker
          id="date-picker-time-step-seconds"
          step={1}
          defaultValue="06:30:15"
        />
      </div>
    </div>
  )
}
