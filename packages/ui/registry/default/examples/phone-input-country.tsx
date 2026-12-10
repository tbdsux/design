import { Label } from "@/registry/default/ui/label"
import { PhoneInput } from "@/registry/default/ui/phone-input"

export default function PhoneInputCountry() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Label htmlFor="phone-input-country">Telefonnummer</Label>
      <PhoneInput
        id="phone-input-country"
        defaultCountry="DE"
        locale="de"
        name="phone"
      />
    </div>
  )
}
