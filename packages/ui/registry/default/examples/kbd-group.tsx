import { Kbd, KbdGroup } from "@/registry/default/ui/kbd"

export default function KbdGroupExample() {
  return (
    <p className="text-sm text-muted-foreground">
      Use{" "}
      <KbdGroup>
        <Kbd>Ctrl + B</Kbd>
        <Kbd>Ctrl + K</Kbd>
      </KbdGroup>{" "}
      to open the command palette
    </p>
  )
}
