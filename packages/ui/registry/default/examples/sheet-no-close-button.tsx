import { Button } from "@/registry/default/ui/button"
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

export default function SheetNoCloseButton() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>
        View order
      </SheetTrigger>
      <SheetContent showCloseButton={false}>
        <SheetHeader>
          <SheetTitle>Order #1042</SheetTitle>
          <SheetDescription>Placed on March 3, 2026.</SheetDescription>
        </SheetHeader>
        <dl className="grid gap-2 px-4">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Status</dt>
            <dd>Shipped</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Items</dt>
            <dd>3</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Total</dt>
            <dd>$84.00</dd>
          </div>
        </dl>
        <SheetFooter>
          <SheetClose render={<Button variant="outline" />}>Done</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
