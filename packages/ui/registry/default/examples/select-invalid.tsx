import { Label } from "@/registry/default/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select"

const countries = [
  { label: "Canada", value: "ca" },
  { label: "Germany", value: "de" },
  { label: "Japan", value: "jp" },
  { label: "United States", value: "us" },
]

export default function SelectInvalid() {
  return (
    <div className="grid gap-2">
      <Label htmlFor="select-invalid">Country</Label>
      <Select items={countries}>
        <SelectTrigger
          id="select-invalid"
          aria-invalid
          aria-describedby="select-invalid-error"
          className="w-48"
        >
          <SelectValue placeholder="Select a country" />
        </SelectTrigger>
        <SelectContent>
          {countries.map((country) => (
            <SelectItem key={country.value} value={country.value}>
              {country.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <p id="select-invalid-error" className="text-sm text-destructive">
        Choose a country to continue.
      </p>
    </div>
  )
}
