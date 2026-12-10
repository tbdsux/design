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

export default function DrawerNested() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" />}>
        Manage plan
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>Your plan</DrawerTitle>
            <DrawerDescription>You are on the Pro plan.</DrawerDescription>
          </DrawerHeader>
          <DrawerFooter className="pt-4">
            <Drawer>
              <DrawerTrigger render={<Button variant="destructive" />}>
                Cancel plan
              </DrawerTrigger>
              <DrawerContent>
                <div className="mx-auto w-full max-w-sm">
                  <DrawerHeader>
                    <DrawerTitle>Cancel your plan?</DrawerTitle>
                    <DrawerDescription>
                      You keep Pro features until the end of the month.
                    </DrawerDescription>
                  </DrawerHeader>
                  <DrawerFooter className="pt-4">
                    <DrawerClose render={<Button variant="destructive" />}>
                      Cancel plan
                    </DrawerClose>
                    <DrawerClose render={<Button variant="outline" />}>
                      Keep plan
                    </DrawerClose>
                  </DrawerFooter>
                </div>
              </DrawerContent>
            </Drawer>
            <DrawerClose render={<Button variant="outline" />}>
              Close
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
