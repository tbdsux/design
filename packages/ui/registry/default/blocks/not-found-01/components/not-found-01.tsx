"use client"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Button, buttonVariants } from "@/registry/default/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/registry/default/ui/item"

const links = [
  {
    title: "Documentation",
    description: "Guides, examples and the API reference.",
    icon: (
      <IconPlaceholder
        lucide="BookOpenIcon"
        tabler="IconBook"
        hugeicons="BookOpen01Icon"
        phosphor="BookOpenIcon"
        remixicon="RiBookOpenLine"
        aria-hidden="true"
      />
    ),
  },
  {
    title: "System status",
    description: "Check for outages and planned maintenance.",
    icon: (
      <IconPlaceholder
        lucide="ActivityIcon"
        tabler="IconActivity"
        hugeicons="Activity01Icon"
        phosphor="PulseIcon"
        remixicon="RiPulseLine"
        aria-hidden="true"
      />
    ),
  },
  {
    title: "Contact support",
    description: "Tell us what you were looking for.",
    icon: (
      <IconPlaceholder
        lucide="LifeBuoyIcon"
        tabler="IconLifebuoy"
        hugeicons="LifebuoyIcon"
        phosphor="LifebuoyIcon"
        remixicon="RiLifebuoyLine"
        aria-hidden="true"
      />
    ),
  },
]

export function NotFound01() {
  return (
    <div className="flex w-full flex-col items-center gap-8">
      <div className="flex max-w-md flex-col items-center gap-3 text-center">
        <p className="font-heading text-6xl font-semibold tracking-tight text-muted-foreground">
          404
        </p>
        <h2 className="font-heading text-2xl font-semibold tracking-tight">
          Page not found
        </h2>
        <p className="text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
          Check the address, or try one of the links below.
        </p>
      </div>
      <div className="flex gap-2">
        <a href="#" className={buttonVariants()}>
          Go home
        </a>
        <Button variant="outline" onClick={() => window.history.back()}>
          Go back
        </Button>
      </div>
      <ItemGroup className="max-w-md">
        {links.map((link) => (
          <Item
            key={link.title}
            variant="outline"
            size="sm"
            render={<a href="#" />}
          >
            <ItemMedia variant="icon">{link.icon}</ItemMedia>
            <ItemContent>
              <ItemTitle>{link.title}</ItemTitle>
              <ItemDescription>{link.description}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <IconPlaceholder
                lucide="ChevronRightIcon"
                tabler="IconChevronRight"
                hugeicons="ArrowRight01Icon"
                phosphor="CaretRightIcon"
                remixicon="RiArrowRightSLine"
                aria-hidden="true"
                className="size-4 text-muted-foreground rtl:rotate-180"
              />
            </ItemActions>
          </Item>
        ))}
      </ItemGroup>
    </div>
  )
}
