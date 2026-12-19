import {
  Listbox,
  ListboxItem,
  ListboxLabel,
  ListboxList,
} from "@/registry/default/ui/listbox"

const fonts = [
  { label: "Inter", value: "inter" },
  { label: "Geist", value: "geist" },
  { label: "IBM Plex Sans", value: "ibm-plex-sans" },
  { label: "Source Serif", value: "source-serif" },
  { label: "JetBrains Mono", value: "jetbrains-mono" },
]

export default function ListboxDemo() {
  return (
    <Listbox defaultValue="geist">
      <div className="flex w-56 flex-col gap-2">
        <ListboxLabel>Font</ListboxLabel>
        <ListboxList>
          {fonts.map((font) => (
            <ListboxItem key={font.value} value={font.value}>
              {font.label}
            </ListboxItem>
          ))}
        </ListboxList>
      </div>
    </Listbox>
  )
}
