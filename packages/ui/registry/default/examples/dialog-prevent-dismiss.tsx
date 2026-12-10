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
import { Label } from "@/registry/default/ui/label"
import { Textarea } from "@/registry/default/ui/textarea"

export default function DialogPreventDismiss() {
  return (
    <Dialog disablePointerDismissal>
      <DialogTrigger render={<Button variant="outline" />}>
        Send feedback
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Send feedback</DialogTitle>
          <DialogDescription>
            Tell us what works and what doesn&apos;t.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-2">
          <Label htmlFor="dialog-feedback">Feedback</Label>
          <Textarea id="dialog-feedback" placeholder="Type your feedback" />
        </div>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            Discard
          </DialogClose>
          <DialogClose render={<Button />}>Send</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
