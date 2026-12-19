import {
  Listbox,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxList,
} from "@/registry/default/ui/listbox"

const teams = [
  {
    name: "Engineering",
    members: [
      { name: "Alex Morgan", id: "user-1" },
      { name: "Sam Taylor", id: "user-2" },
      { name: "Jamie Wilson", id: "user-3" },
    ],
  },
  {
    name: "Design",
    members: [
      { name: "Robin Chen", id: "user-4" },
      { name: "Casey Brown", id: "user-5" },
    ],
  },
]

export default function ListboxGroups() {
  return (
    <Listbox defaultValue="user-2">
      <ListboxList aria-label="Assign to" className="w-56">
        {teams.map((team) => (
          <ListboxGroup key={team.name}>
            <ListboxGroupLabel>{team.name}</ListboxGroupLabel>
            {team.members.map((member) => (
              <ListboxItem key={member.id} value={member.id}>
                {member.name}
              </ListboxItem>
            ))}
          </ListboxGroup>
        ))}
      </ListboxList>
    </Listbox>
  )
}
