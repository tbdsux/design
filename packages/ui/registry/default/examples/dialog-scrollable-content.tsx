import { Button } from "@/registry/default/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/default/ui/dialog"

const sections = [
  "Accounts",
  "Content",
  "Payments",
  "Privacy",
  "Termination",
  "Changes to these terms",
]

export default function DialogScrollableContent() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        Terms of service
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Terms of service</DialogTitle>
          <DialogDescription>Last updated March 2026.</DialogDescription>
        </DialogHeader>
        <div className="-mx-4 grid max-h-80 gap-4 overflow-y-auto px-4">
          {sections.map((title) => (
            <section key={title} className="grid gap-1">
              <h3 className="font-medium">{title}</h3>
              <p className="text-muted-foreground">
                You are responsible for what you do with your account. Keep your
                password safe and tell us right away if you think someone else
                has used it. We may update this section, and we will let you
                know by email before the change takes effect.
              </p>
            </section>
          ))}
        </div>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            Decline
          </DialogClose>
          <DialogClose render={<Button />}>Accept</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
