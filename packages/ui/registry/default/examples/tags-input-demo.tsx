import { TagsInput } from "@/registry/default/ui/tags-input"

export default function TagsInputDemo() {
  return (
    <TagsInput
      defaultValue={["design", "accessibility"]}
      placeholder="Add a tag"
      aria-label="Tags"
      className="max-w-sm"
    />
  )
}
