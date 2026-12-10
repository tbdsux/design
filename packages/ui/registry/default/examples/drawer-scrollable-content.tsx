import { Button } from "@/registry/default/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/default/ui/drawer"

const releases = Array.from({ length: 12 }, (_, i) => `v2.${12 - i}.0`)

export default function DrawerScrollableContent() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" />}>
        Release notes
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Release notes</DrawerTitle>
          <DrawerDescription>
            Everything that changed this year.
          </DrawerDescription>
        </DrawerHeader>
        <div className="min-h-0 flex-1 overflow-y-auto p-4">
          {releases.map((version) => (
            <section
              key={version}
              className="grid gap-1 border-b py-3 last:border-b-0"
            >
              <h3 className="font-medium">{version}</h3>
              <p className="text-muted-foreground">
                Fixed focus return when a popover closes. Added a line variant
                to tabs. Made the drawer handle easier to grab on touch screens.
              </p>
            </section>
          ))}
        </div>
        <DrawerFooter className="pt-4">
          <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
