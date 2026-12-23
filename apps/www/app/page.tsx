import type { Metadata } from "next"
import Link from "next/link"

import { LandingDemo } from "@/components/landing-demo"
import { components } from "@/lib/registry"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/registry/default/ui/button"
import { InstallSnippet } from "@/registry/default/ui/install-snippet"
import { Kbd } from "@/registry/default/ui/kbd"

export const metadata: Metadata = {
  description:
    "The component library for tbdh.dev projects: React components for dashboards and AI interfaces, built on Base UI.",
}

const conventions = [
  {
    title: "Tone",
    href: "/docs/styling#tone",
    text: "Badges, alerts and banners take a tone named after a color token, so a status reads the same everywhere.",
    code: '<Badge tone="warning">Degraded</Badge>',
  },
  {
    title: "Size",
    href: "/docs/styling#size",
    text: "Inputs, selects and toggles use Button's four heights. Put any two side by side and they line up.",
    code: '<Input size="sm" />',
  },
  {
    title: "Density",
    href: "/docs/styling#density",
    text: "Make a page or one panel compact or comfortable with one attribute. Nothing in the components changes.",
    code: '<html data-density="compact">',
  },
  {
    title: "Theme",
    href: "/docs/styling#the-theme",
    text: "Grays with a cool tint, status colors that pass contrast in both modes, and shadows that still show on a dark page.",
    code: "npx shadcn@latest add @tbdh-design/theme",
  },
  {
    title: "Base UI",
    href: "/docs/introduction#conventions",
    text: "Compose with the render prop, and import every part on its own, like AccordionItem.",
    code: "<DialogTrigger render={<Button />}>",
  },
]

const groups = [
  {
    title: "Dashboards",
    names: [
      "stat-card",
      "chart",
      "data-table",
      "table",
      "kanban",
      "timeline",
      "meter",
      "progress",
      "status-dot",
      "relative-time",
      "sidebar",
      "tree-view",
      "listbox",
      "sortable",
      "resizable",
      "toolbar",
    ],
  },
  {
    title: "AI interfaces",
    names: [
      "prompt-input",
      "prompt-editor",
      "response",
      "message",
      "message-scroller",
      "bubble",
      "trace",
      "citation",
      "attachment",
      "shimmering-text",
      "marker",
      "code-block",
      "questionnaire",
    ],
  },
  {
    title: "Forms",
    names: [
      "field",
      "form",
      "save-bar",
      "input",
      "input-group",
      "textarea",
      "select",
      "native-select",
      "combobox",
      "autocomplete",
      "checkbox",
      "checkbox-group",
      "radio-group",
      "switch",
      "slider",
      "number-field",
      "date-picker",
      "calendar",
      "input-otp",
      "otp-field",
      "password-input",
      "phone-input",
      "tags-input",
      "mention-input",
      "editor",
      "color-picker",
      "emoji-picker",
      "rating",
      "dropzone",
      "image-crop",
      "signature-pad",
      "toggle",
      "toggle-group",
      "segmented-control",
      "label",
    ],
  },
]

// Anything not named above lands in "Everything else", so new components always show up.
const named = new Set(groups.flatMap((group) => group.names))
const index = [
  ...groups.map((group) => ({
    title: group.title,
    items: components.filter((item) => group.names.includes(item.name)),
  })),
  {
    title: "Everything else",
    items: components.filter((item) => !named.has(item.name)),
  },
]

export default function Page() {
  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-24 px-6 pt-12 pb-20 md:pt-20">
      <section className="flex flex-col gap-12">
        <div className="flex max-w-5xl flex-col gap-6">
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl lg:leading-[1.05]">
            Components for dashboards and AI interfaces
          </h1>
          <p className="max-w-[60ch] text-lg text-pretty text-muted-foreground">
            The component library for tbdh.dev projects, built on Base UI and
            Tailwind CSS. Add them with the shadcn CLI, and the source lands in
            your project for you to change.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/docs/get-started"
              className={buttonVariants({ size: "lg" })}
            >
              Get started
            </Link>
            <Link
              href="#components"
              className={buttonVariants({ size: "lg", variant: "outline" })}
            >
              Browse components
            </Link>
          </div>
        </div>
        <LandingDemo />
      </section>

      <section aria-labelledby="conventions" className="flex flex-col gap-8">
        <div className="flex max-w-3xl flex-col gap-3">
          <h2
            id="conventions"
            className="text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            Conventions
          </h2>
          <p className="max-w-[60ch] text-muted-foreground">
            A few rules every component follows, so they fit together.
          </p>
        </div>
        <dl className="divide-y border-y">
          {conventions.map((item) => (
            <div
              key={item.title}
              className="grid gap-2 py-6 md:grid-cols-[10rem_minmax(0,1fr)_minmax(0,22rem)] md:gap-8"
            >
              <dt className="font-medium">
                <Link
                  href={item.href}
                  className="underline-offset-4 hover:underline"
                >
                  {item.title}
                </Link>
              </dt>
              <dd className="max-w-[60ch] text-muted-foreground">
                {item.text}
              </dd>
              <dd>
                <code className="font-mono text-sm wrap-break-word">
                  {item.code}
                </code>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section
        id="components"
        aria-labelledby="components-heading"
        className="flex scroll-mt-20 flex-col gap-8"
      >
        <div className="flex max-w-3xl flex-col gap-3">
          <h2
            id="components-heading"
            className="text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            {components.length} components
          </h2>
          <p className="max-w-[60ch] text-muted-foreground">
            Grouped by what you&apos;d build with them. Each page has a live
            demo, examples and the install command.
          </p>
        </div>
        {/* Long groups take two columns, so the lists end at about the same height. */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6">
          {index.map((group) => (
            <div
              key={group.title}
              className={cn(
                "flex flex-col gap-3",
                group.items.length > 20 && "sm:col-span-2"
              )}
            >
              <h3 className="font-medium">
                {group.title}{" "}
                <span className="font-normal text-muted-foreground tabular-nums">
                  {group.items.length}
                </span>
              </h3>
              <ul
                className={cn(
                  "text-sm *:mb-1.5",
                  group.items.length > 20 && "columns-2 gap-x-8"
                )}
              >
                {group.items.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={`/docs/components/${item.name}`}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="install"
        className="flex flex-col gap-4 border-t pt-12"
      >
        <h2
          id="install"
          className="text-2xl font-semibold tracking-tight sm:text-3xl"
        >
          Add your first component
        </h2>
        <p className="max-w-[60ch] text-muted-foreground">
          Point the shadcn CLI at this registry, then add a component.{" "}
          <Link
            href="/docs/get-started"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Get started
          </Link>{" "}
          covers the setup.
        </p>
        <InstallSnippet
          command="run"
          packages="shadcn@latest add @tbdh-design/stat-card"
          className="max-w-xl"
        />
        <p className="text-sm text-muted-foreground">
          Press <Kbd>D</Kbd> to switch between light and dark.
        </p>
      </section>
    </main>
  )
}
