import { Button } from "@/registry/default/ui/button"
import { Textarea } from "@/registry/default/ui/textarea"

export default function TextareaWithButton() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Textarea placeholder="Type your message here." aria-label="Message" />
      <Button>Send message</Button>
    </div>
  )
}
