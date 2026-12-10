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

export default function DrawerNonModal() {
  return (
    <Drawer modal={false} disablePointerDismissal>
      <DrawerTrigger render={<Button variant="outline" />}>
        Show cookie notice
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>We use cookies</DrawerTitle>
            <DrawerDescription>
              Only the ones needed to keep you signed in. You can keep using the
              page while this is open.
            </DrawerDescription>
          </DrawerHeader>
          <DrawerFooter className="pt-4">
            <DrawerClose render={<Button />}>OK</DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
