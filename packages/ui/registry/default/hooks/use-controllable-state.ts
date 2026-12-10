import * as React from "react"

// State that a parent can control with value and onChange, or leave to the
// component with defaultValue, the way a native input works.
export function useControllableState<T>({
  value,
  defaultValue,
  onChange,
}: {
  value?: T
  defaultValue: T
  onChange?: (value: T) => void
}) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue)
  const isControlled = value !== undefined
  const current = isControlled ? value : uncontrolled

  const setValue = React.useCallback(
    (next: T) => {
      if (Object.is(next, current)) return
      if (!isControlled) setUncontrolled(next)
      onChange?.(next)
    },
    [current, isControlled, onChange]
  )

  return [current, setValue] as const
}
