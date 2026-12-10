import {
  ColorPicker,
  ColorPickerInput,
  ColorPickerSwatch,
} from "@/registry/default/ui/color-picker"

const colors = [
  { name: "Red", value: "#ef4444" },
  { name: "Orange", value: "#f97316" },
  { name: "Yellow", value: "#eab308" },
  { name: "Green", value: "#22c55e" },
  { name: "Blue", value: "#3b82f6" },
  { name: "Purple", value: "#a855f7" },
  { name: "Gray", value: "#71717a" },
]

export default function ColorPickerDemo() {
  return (
    <div className="flex flex-col gap-3">
      <span id="color-picker-demo-label" className="text-sm font-medium">
        Label color
      </span>
      <ColorPicker
        defaultValue="#3b82f6"
        name="color"
        aria-labelledby="color-picker-demo-label"
      >
        {colors.map((color) => (
          <ColorPickerSwatch
            key={color.value}
            value={color.value}
            aria-label={color.name}
          />
        ))}
        <ColorPickerInput />
      </ColorPicker>
    </div>
  )
}
