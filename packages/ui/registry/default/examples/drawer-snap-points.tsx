import { Button } from "@/registry/default/ui/button"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/default/ui/drawer"

const stops = Array.from({ length: 16 }, (_, i) => `Stop ${i + 1}`)

export default function DrawerSnapPoints() {
  return (
    <Drawer snapPoints={[0.5, 1]} showSwipeHandle>
      <DrawerTrigger render={<Button variant="outline" />}>
        Show route
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Route</DrawerTitle>
          <DrawerDescription>Drag up to see every stop.</DrawerDescription>
        </DrawerHeader>
        <ol className="min-h-0 flex-1 overflow-y-auto p-4">
          {stops.map((stop) => (
            <li key={stop} className="border-b py-2 last:border-b-0">
              {stop}
            </li>
          ))}
        </ol>
      </DrawerContent>
    </Drawer>
  )
}
