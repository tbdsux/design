import { DatePicker } from "@/registry/default/ui/date-picker"

export default function DatePickerMinDate() {
  return (
    <DatePicker
      placeholder="Pick a delivery date"
      calendarProps={{ disabled: { before: new Date() } }}
    />
  )
}
