import { Input } from "@/registry/default/ui/input"
import { Label } from "@/registry/default/ui/label"

export default function LabelDemo() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="label-email">Email</Label>
      <Input id="label-email" type="email" placeholder="you@example.com" />
    </div>
  )
}
