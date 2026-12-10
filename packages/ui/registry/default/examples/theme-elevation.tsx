const shadows = ["shadow-xs", "shadow-sm", "shadow-md", "shadow-lg", "shadow-xl", "shadow-2xl"]

export default function ThemeElevation() {
  return (
    <div className="grid w-full grid-cols-2 gap-8 sm:grid-cols-3">
      {shadows.map((shadow) => (
        <div
          key={shadow}
          className={`flex h-20 items-center justify-center rounded-xl bg-card text-sm text-muted-foreground ${shadow}`}
        >
          {shadow}
        </div>
      ))}
    </div>
  )
}
