const tokens = [
  "background",
  "foreground",
  "primary",
  "secondary",
  "muted",
  "muted-foreground",
  "accent",
  "border",
  "ring",
  "destructive",
  "success",
  "warning",
  "info",
]

export default function ThemeColors() {
  return (
    <div className="grid w-full grid-cols-3 gap-4 sm:grid-cols-5">
      {tokens.map((token) => (
        <div key={token} className="flex flex-col gap-1.5">
          <div
            className="h-12 rounded-lg ring-1 ring-foreground/10"
            style={{ background: `var(--${token})` }}
          />
          <code className="text-xs text-muted-foreground">{token}</code>
        </div>
      ))}
    </div>
  )
}
