import { Input } from "@/registry/default/ui/input"

export default function InputDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Input type="email" placeholder="Email" />
      <Input placeholder="Disabled" disabled />
      <Input placeholder="Invalid" aria-invalid />
    </div>
  )
}
