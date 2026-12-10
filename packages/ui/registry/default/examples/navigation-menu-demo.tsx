import Link from "next/link"

import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/registry/default/ui/navigation-menu"

const components = [
  {
    title: "Accordion",
    href: "/docs/components/accordion",
    description:
      "A stack of headings that each expand to reveal a section of content.",
  },
  {
    title: "Collapsible",
    href: "/docs/components/collapsible",
    description:
      "A panel that expands and collapses when its trigger is pressed.",
  },
  {
    title: "Dialog",
    href: "/docs/components/dialog",
    description:
      "A window overlaid on the page that blocks the content behind it.",
  },
  {
    title: "Pagination",
    href: "/docs/components/pagination",
    description: "Links to the pages of a list, with previous and next links.",
  },
  {
    title: "Popover",
    href: "/docs/components/popover",
    description:
      "Shows rich content in a floating panel anchored to a trigger.",
  },
  {
    title: "Tabs",
    href: "/docs/components/tabs",
    description: "Switches between panels of content, one shown at a time.",
  },
]

function ListItem({
  title,
  href,
  children,
}: {
  title: string
  href: string
  children: React.ReactNode
}) {
  return (
    <li>
      <NavigationMenuLink render={<Link href={href} />}>
        <div className="flex flex-col gap-1">
          <div className="leading-none font-medium">{title}</div>
          <div className="line-clamp-2 text-muted-foreground">{children}</div>
        </div>
      </NavigationMenuLink>
    </li>
  )
}

export default function NavigationMenuDemo() {
  return (
    <NavigationMenu aria-label="Main">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="w-96">
              <ListItem href="/docs/introduction" title="Introduction">
                Components built on Base UI, distributed as a shadcn registry.
              </ListItem>
              <ListItem href="/docs/get-started" title="Get started">
                Add the registry to your project and install a component.
              </ListItem>
              <ListItem
                href="/docs/components/form/form-react-hook-form"
                title="Forms"
              >
                Form blocks for the most common form libraries.
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem className="hidden md:flex">
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-100 gap-2 md:w-125 md:grid-cols-2 lg:w-150">
              {components.map((component) => (
                <ListItem
                  key={component.title}
                  title={component.title}
                  href={component.href}
                >
                  {component.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>With icon</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-50">
              <li>
                <NavigationMenuLink href="#">
                  <IconPlaceholder
                    lucide="CircleAlertIcon"
                    tabler="IconAlertCircle"
                    hugeicons="AlertCircleIcon"
                    phosphor="WarningCircleIcon"
                    remixicon="RiErrorWarningLine"
                    aria-hidden="true"
                  />
                  Backlog
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#">
                  <IconPlaceholder
                    lucide="CircleDashedIcon"
                    tabler="IconCircleDashed"
                    hugeicons="DashedLineCircleIcon"
                    phosphor="CircleDashedIcon"
                    remixicon="RiLoader2Line"
                    aria-hidden="true"
                  />
                  To do
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#">
                  <IconPlaceholder
                    lucide="CircleCheckIcon"
                    tabler="IconCircleCheck"
                    hugeicons="CheckmarkCircle02Icon"
                    phosphor="CheckCircleIcon"
                    remixicon="RiCheckboxCircleLine"
                    aria-hidden="true"
                  />
                  Done
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink
            render={<Link href="/docs/components/navigation-menu" />}
            className={navigationMenuTriggerStyle()}
          >
            Docs
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
