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

const notifications = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  title: `Build #${120 - i} passed`,
  time: `${i + 1}h ago`,
}))

export default function SheetScrollableContent() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>
        Notifications
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Notifications</SheetTitle>
          <SheetDescription>Activity from the last 24 hours.</SheetDescription>
        </SheetHeader>
        <ul className="flex-1 overflow-y-auto px-4">
          {notifications.map(({ id, title, time }) => (
            <li
              key={id}
              className="flex justify-between border-b py-2 last:border-b-0"
            >
              <span>{title}</span>
              <span className="text-muted-foreground">{time}</span>
            </li>
          ))}
        </ul>
        <SheetFooter>
          <SheetClose render={<Button variant="outline" />}>
            Mark all as read
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
