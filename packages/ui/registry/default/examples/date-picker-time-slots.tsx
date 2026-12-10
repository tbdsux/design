import { format } from "date-fns"

import { Label } from "@/registry/default/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select"

// Every 30 minutes from 9:00 to 17:00. date-fns rather than toLocaleTimeString,
// so the server and the browser render the same labels.
const slots = Array.from({ length: 17 }, (_, i) => {
  const time = new Date(2000, 0, 1, 9, i * 30)
  return { value: format(time, "HH:mm"), label: format(time, "h:mm a") }
})

const booked = new Set(["11:00", "11:30", "14:00"])

export default function DatePickerTimeSlots() {
  return (
    <div className="grid gap-2">
      <Label htmlFor="date-picker-time-slots">Delivery slot</Label>
      <Select items={slots} name="slot">
        <SelectTrigger id="date-picker-time-slots" className="w-40">
          <SelectValue placeholder="Pick a time" />
        </SelectTrigger>
        <SelectContent>
          {slots.map((slot) => (
            <SelectItem
              key={slot.value}
              value={slot.value}
              disabled={booked.has(slot.value)}
            >
              {slot.label}
              {booked.has(slot.value) && (
                <span className="ms-auto text-muted-foreground">Booked</span>
              )}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
