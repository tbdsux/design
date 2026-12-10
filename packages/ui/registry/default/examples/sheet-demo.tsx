import { Button } from "@/registry/default/ui/button"
import { Input } from "@/registry/default/ui/input"
import { Label } from "@/registry/default/ui/label"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/registry/default/ui/sheet"

const sides = ["top", "right", "bottom", "left"] as const

export default function SheetDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      {sides.map((side) => (
        <Sheet key={side}>
          <SheetTrigger
            render={<Button variant="outline" className="capitalize" />}
          >
            {side}
          </SheetTrigger>
          <SheetContent side={side}>
            <SheetHeader>
              <SheetTitle>Edit profile</SheetTitle>
              <SheetDescription>
                Change your public details. Save when you are done.
              </SheetDescription>
            </SheetHeader>
            <div className="grid gap-4 px-4">
              <div className="grid gap-2">
                <Label htmlFor={`sheet-${side}-name`}>Name</Label>
                <Input id={`sheet-${side}-name`} defaultValue="Ada Lovelace" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor={`sheet-${side}-username`}>Username</Label>
                <Input id={`sheet-${side}-username`} defaultValue="@ada" />
              </div>
            </div>
            <SheetFooter>
              <SheetClose render={<Button />}>Save changes</SheetClose>
              <SheetClose render={<Button variant="outline" />}>
                Cancel
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  )
}
