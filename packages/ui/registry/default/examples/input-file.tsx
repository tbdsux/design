import { Input } from "@/registry/default/ui/input"
import { Label } from "@/registry/default/ui/label"

export default function InputFile() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="input-file-picture">Picture</Label>
      <Input id="input-file-picture" type="file" accept="image/*" />
    </div>
  )
}
