import { Button } from "@/registry/default/ui/button"
import { Input } from "@/registry/default/ui/input"

export default function InputSizes() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      {(["sm", "default", "lg"] as const).map((size) => (
        <div key={size} className="flex items-center gap-2">
          <Input
            size={size}
            type="email"
            placeholder="Email"
            aria-label={`Email, ${size}`}
          />
          <Button size={size} variant="outline">
            Subscribe
          </Button>
        </div>
      ))}
    </div>
  )
}
