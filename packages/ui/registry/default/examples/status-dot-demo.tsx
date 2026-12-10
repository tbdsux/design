import { StatusDot } from "@/registry/default/ui/status-dot"

const people = [
  { name: "Olivia Martin", status: "online" },
  { name: "Jackson Lee", status: "away" },
  { name: "Isabella Nguyen", status: "busy" },
  { name: "William Kim", status: "offline" },
] as const

export default function StatusDotDemo() {
  return (
    <ul className="flex flex-col gap-3 text-sm">
      {people.map((person) => (
        <li key={person.name} className="flex items-center gap-2">
          <StatusDot status={person.status} />
          {person.name}
        </li>
      ))}
    </ul>
  )
}
