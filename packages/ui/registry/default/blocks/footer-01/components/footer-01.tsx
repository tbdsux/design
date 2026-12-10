"use client"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Button, buttonVariants } from "@/registry/default/ui/button"
import { Field, FieldError, FieldLabel } from "@/registry/default/ui/field"
import { Form } from "@/registry/default/ui/form"
import { Input } from "@/registry/default/ui/input"
import { Separator } from "@/registry/default/ui/separator"
import { StatusDot } from "@/registry/default/ui/status-dot"

const columns = [
  {
    title: "Product",
    links: ["Features", "Pricing", "Changelog", "Integrations"],
  },
  { title: "Company", links: ["About", "Customers", "Careers", "Contact"] },
  { title: "Resources", links: ["Docs", "Guides", "Blog", "Community"] },
  { title: "Legal", links: ["Privacy", "Terms", "Security", "Cookies"] },
]

const socials = [
  {
    label: "Email",
    icon: (
      <IconPlaceholder
        lucide="MailIcon"
        tabler="IconMail"
        hugeicons="Mail01Icon"
        phosphor="EnvelopeIcon"
        remixicon="RiMailLine"
        aria-hidden="true"
      />
    ),
  },
  {
    label: "RSS feed",
    icon: (
      <IconPlaceholder
        lucide="RssIcon"
        tabler="IconRss"
        hugeicons="RssIcon"
        phosphor="RssIcon"
        remixicon="RiRssLine"
        aria-hidden="true"
      />
    ),
  },
  {
    label: "Community forum",
    icon: (
      <IconPlaceholder
        lucide="MessageCircleIcon"
        tabler="IconMessageCircle"
        hugeicons="Message01Icon"
        phosphor="ChatCircleIcon"
        remixicon="RiChat3Line"
        aria-hidden="true"
      />
    ),
  },
]

export function Footer01() {
  return (
    <footer className="flex w-full max-w-5xl flex-col gap-10">
      <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
        <div className="flex max-w-xs flex-col gap-6">
          <div className="flex flex-col gap-2">
            <a
              href="#"
              className="flex items-center gap-2 self-start font-heading font-semibold"
            >
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <IconPlaceholder
                  lucide="GalleryVerticalEndIcon"
                  tabler="IconStack2"
                  hugeicons="Layers01Icon"
                  phosphor="StackIcon"
                  remixicon="RiStackLine"
                  aria-hidden="true"
                  className="size-4"
                />
              </span>
              Acme
            </a>
            <p className="text-sm text-muted-foreground">
              Plan, build and ship with your whole team in one place.
            </p>
          </div>
          {/* Add the email to your mailing list here. */}
          <Form onFormSubmit={() => {}}>
            <Field name="email">
              <FieldLabel>Get product updates</FieldLabel>
              <div className="flex gap-2">
                <Input
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                />
                <Button type="submit" variant="outline">
                  Subscribe
                </Button>
              </div>
              <FieldError />
            </Field>
          </Form>
        </div>
        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-8 sm:grid-cols-4"
        >
          {columns.map((column) => (
            <div key={column.title} className="flex flex-col gap-3">
              <h2 className="text-sm font-medium">{column.title}</h2>
              <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-foreground">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <Separator />
      <div className="flex flex-col gap-4 text-sm text-muted-foreground sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} Acme Inc.</p>
        <a href="#" className="flex items-center gap-2 hover:text-foreground">
          <StatusDot aria-hidden="true" />
          All systems normal
        </a>
        <div className="flex gap-1 sm:ms-auto">
          {socials.map((social) => (
            <a
              key={social.label}
              href="#"
              aria-label={social.label}
              className={buttonVariants({ variant: "ghost", size: "icon" })}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
