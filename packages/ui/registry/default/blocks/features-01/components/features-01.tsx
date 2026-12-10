import { IconPlaceholder } from "@/components/icon-placeholder"

const features = [
  {
    title: "Fast by default",
    description: "Pages load from the edge in under 100 ms, wherever you are.",
    icon: (
      <IconPlaceholder
        lucide="ZapIcon"
        tabler="IconBolt"
        hugeicons="FlashIcon"
        phosphor="LightningIcon"
        remixicon="RiFlashlightLine"
        aria-hidden="true"
        className="size-5"
      />
    ),
  },
  {
    title: "Secure from day one",
    description: "SSO, audit logs and encryption at rest come with every plan.",
    icon: (
      <IconPlaceholder
        lucide="ShieldCheckIcon"
        tabler="IconShieldCheck"
        hugeicons="SecurityCheckIcon"
        phosphor="ShieldCheckIcon"
        remixicon="RiShieldCheckLine"
        aria-hidden="true"
        className="size-5"
      />
    ),
  },
  {
    title: "Built for teams",
    description:
      "Work on the same project together, with changes in real time.",
    icon: (
      <IconPlaceholder
        lucide="UsersIcon"
        tabler="IconUsers"
        hugeicons="UserGroupIcon"
        phosphor="UsersIcon"
        remixicon="RiTeamLine"
        aria-hidden="true"
        className="size-5"
      />
    ),
  },
  {
    title: "Analytics included",
    description:
      "See what people use and where they drop off, no setup needed.",
    icon: (
      <IconPlaceholder
        lucide="ChartColumnIcon"
        tabler="IconChartBar"
        hugeicons="ChartColumnIcon"
        phosphor="ChartBarIcon"
        remixicon="RiBarChartLine"
        aria-hidden="true"
        className="size-5"
      />
    ),
  },
  {
    title: "Global by design",
    description: "Run in 30 regions and keep each customer's data where it is.",
    icon: (
      <IconPlaceholder
        lucide="GlobeIcon"
        tabler="IconWorld"
        hugeicons="Globe02Icon"
        phosphor="GlobeIcon"
        remixicon="RiGlobalLine"
        aria-hidden="true"
        className="size-5"
      />
    ),
  },
  {
    title: "Plays well with others",
    description:
      "Connect the tools you already use, or build your own on the API.",
    icon: (
      <IconPlaceholder
        lucide="PlugIcon"
        tabler="IconPlug"
        hugeicons="PlugSocketIcon"
        phosphor="PlugIcon"
        remixicon="RiPlugLine"
        aria-hidden="true"
        className="size-5"
      />
    ),
  },
]

export function Features01() {
  return (
    <div className="flex w-full max-w-5xl flex-col items-center gap-12">
      <div className="flex max-w-2xl flex-col items-center gap-2 text-center">
        <h2 className="font-heading text-3xl font-semibold tracking-tight">
          Everything you need to ship
        </h2>
        <p className="text-pretty text-muted-foreground">
          One workspace for the whole team, with the tools you&apos;d otherwise
          stitch together yourself.
        </p>
      </div>
      <ul className="grid w-full gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <li key={feature.title} className="flex flex-col gap-4">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              {feature.icon}
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-medium">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
