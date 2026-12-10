import { Button } from "@/registry/default/ui/button"
import { ButtonGroup } from "@/registry/default/ui/button-group"

export default function ButtonGroupSize() {
  return (
    <div className="flex flex-col items-start gap-6">
      {(["sm", "default", "lg"] as const).map((size) => (
        <ButtonGroup key={size} aria-label="Message actions">
          <Button variant="outline" size={size}>
            Archive
          </Button>
          <Button variant="outline" size={size}>
            Report
          </Button>
          <Button variant="outline" size={size}>
            Snooze
          </Button>
        </ButtonGroup>
      ))}
    </div>
  )
}
