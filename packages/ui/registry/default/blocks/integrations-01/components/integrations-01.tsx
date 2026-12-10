"use client"

import { useState } from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Button } from "@/registry/default/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/registry/default/ui/empty"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/default/ui/input-group"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemHeader,
  ItemTitle,
} from "@/registry/default/ui/item"
import { Switch } from "@/registry/default/ui/switch"
import { Tabs, TabsList, TabsTrigger } from "@/registry/default/ui/tabs"

const categories = {
  communication: "Communication",
  development: "Development",
  productivity: "Productivity",
  payments: "Payments",
}

type Category = keyof typeof categories

const initialIntegrations: {
  id: string
  name: string
  description: string
  category: Category
  connected: boolean
}[] = [
  {
    id: "slack",
    name: "Slack",
    description: "Post updates and alerts to your channels.",
    category: "communication",
    connected: true,
  },
  {
    id: "discord",
    name: "Discord",
    description: "Send release notes to your community server.",
    category: "communication",
    connected: false,
  },
  {
    id: "github",
    name: "GitHub",
    description: "Link commits and pull requests to tasks.",
    category: "development",
    connected: true,
  },
  {
    id: "sentry",
    name: "Sentry",
    description: "Turn new errors into tasks automatically.",
    category: "development",
    connected: false,
  },
  {
    id: "notion",
    name: "Notion",
    description: "Sync docs and meeting notes with projects.",
    category: "productivity",
    connected: false,
  },
  {
    id: "google-calendar",
    name: "Google Calendar",
    description: "Show due dates on your calendar.",
    category: "productivity",
    connected: true,
  },
  {
    id: "stripe",
    name: "Stripe",
    description: "Track payments and subscriptions.",
    category: "payments",
    connected: false,
  },
  {
    id: "paypal",
    name: "PayPal",
    description: "Reconcile payouts with your invoices.",
    category: "payments",
    connected: false,
  },
]

export function Integrations01() {
  const [integrations, setIntegrations] = useState(initialIntegrations)
  const [category, setCategory] = useState<Category | "all">("all")
  const [search, setSearch] = useState("")

  const query = search.trim().toLowerCase()
  const shown = integrations.filter(
    (integration) =>
      (category === "all" || integration.category === category) &&
      (integration.name.toLowerCase().includes(query) ||
        integration.description.toLowerCase().includes(query))
  )

  return (
    <Card className="w-full max-w-3xl">
      <CardHeader>
        <CardTitle className="text-lg">Integrations</CardTitle>
        <CardDescription>
          Connect the tools your team already uses.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <Tabs
            value={category}
            onValueChange={setCategory}
            className="min-w-0"
          >
            <TabsList className="max-w-full justify-start overflow-x-auto">
              <TabsTrigger value="all">All</TabsTrigger>
              {Object.entries(categories).map(([value, label]) => (
                <TabsTrigger key={value} value={value}>
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <InputGroup className="sm:max-w-56">
            <InputGroupInput
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search integrations"
              aria-label="Search integrations"
            />
            <InputGroupAddon>
              <IconPlaceholder
                lucide="SearchIcon"
                tabler="IconSearch"
                hugeicons="Search01Icon"
                phosphor="MagnifyingGlassIcon"
                remixicon="RiSearchLine"
                aria-hidden="true"
              />
            </InputGroupAddon>
          </InputGroup>
        </div>
        {shown.length === 0 ? (
          <Empty className="border">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <IconPlaceholder
                  lucide="SearchIcon"
                  tabler="IconSearch"
                  hugeicons="Search01Icon"
                  phosphor="MagnifyingGlassIcon"
                  remixicon="RiSearchLine"
                  aria-hidden="true"
                />
              </EmptyMedia>
              <EmptyTitle>No integrations found</EmptyTitle>
              <EmptyDescription>
                Try another search or category.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearch("")
                  setCategory("all")
                }}
              >
                Clear filters
              </Button>
            </EmptyContent>
          </Empty>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {shown.map((integration) => (
              <Item
                key={integration.id}
                variant="outline"
                className="content-start"
              >
                <ItemHeader>
                  <div
                    aria-hidden="true"
                    className="flex size-9 items-center justify-center rounded-lg bg-muted font-medium"
                  >
                    {integration.name[0]}
                  </div>
                  <div className="flex items-center gap-2">
                    {integration.connected && (
                      // Open this integration's settings here.
                      <Button
                        variant="ghost"
                        size="sm"
                        aria-label={`Configure ${integration.name}`}
                      >
                        Configure
                      </Button>
                    )}
                    {/* Start your OAuth flow here, or remove the connection when it turns off. */}
                    <Switch
                      checked={integration.connected}
                      onCheckedChange={(connected) =>
                        setIntegrations(
                          integrations.map((item) =>
                            item.id === integration.id
                              ? { ...item, connected }
                              : item
                          )
                        )
                      }
                      aria-label={`Connect ${integration.name}`}
                    />
                  </div>
                </ItemHeader>
                <ItemContent>
                  <ItemTitle>{integration.name}</ItemTitle>
                  <ItemDescription>{integration.description}</ItemDescription>
                </ItemContent>
              </Item>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
