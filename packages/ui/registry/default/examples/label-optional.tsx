import { Input } from "@/registry/default/ui/input"
import { Label } from "@/registry/default/ui/label"

export default function LabelOptional() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="label-optional-company">
        Company
        <span className="font-normal text-muted-foreground">(optional)</span>
      </Label>
      <Input id="label-optional-company" placeholder="Acme Inc." />
    </div>
  )
}
