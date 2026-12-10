"use client"

import * as React from "react"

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

export default function SheetControlled() {
  const [open, setOpen] = React.useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={<Button variant="outline" />}>
        Invite member
      </SheetTrigger>
      <SheetContent>
        <form
          className="flex flex-1 flex-col"
          onSubmit={(event) => {
            event.preventDefault()
            setOpen(false)
          }}
        >
          <SheetHeader>
            <SheetTitle>Invite member</SheetTitle>
            <SheetDescription>
              We&apos;ll email them a link to join the team.
            </SheetDescription>
          </SheetHeader>
          <div className="grid gap-2 px-4">
            <Label htmlFor="sheet-invite-email">Email</Label>
            <Input
              id="sheet-invite-email"
              type="email"
              placeholder="name@example.com"
              required
            />
          </div>
          <SheetFooter>
            <Button type="submit">Send invite</Button>
            <SheetClose render={<Button variant="outline" />}>
              Cancel
            </SheetClose>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  )
}
