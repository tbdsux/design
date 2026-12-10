import { Label } from "@/registry/default/ui/label"
import { Switch } from "@/registry/default/ui/switch"

export default function SwitchDescription() {
  return (
    <div className="flex max-w-xs items-start gap-3">
      <Switch
        id="switch-share"
        aria-describedby="switch-share-description"
        defaultChecked
      />
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="switch-share">Share across devices</Label>
        <p
          id="switch-share-description"
          className="text-sm text-muted-foreground"
        >
          Focus mode turns on for all your devices when you turn it on here.
        </p>
      </div>
    </div>
  )
}
