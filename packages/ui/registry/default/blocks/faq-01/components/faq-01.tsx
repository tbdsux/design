import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/default/ui/accordion"
import { buttonVariants } from "@/registry/default/ui/button"

const questions = [
  {
    q: "Is there a free plan?",
    a: "Yes. The Starter plan is free forever for one project. Upgrade any time, and you only pay from that day on.",
  },
  {
    q: "Can I cancel at any time?",
    a: "Yes. Cancel from the billing page and your plan stays active until the end of the period you paid for. We don't charge cancellation fees.",
  },
  {
    q: "Do you offer discounts for nonprofits and education?",
    a: "We give 50% off Pro to registered nonprofits, schools and students. Write to us from your organization's email to apply.",
  },
  {
    q: "Where is my data stored?",
    a: "In the region you pick when you create the workspace: the US or the EU. It never leaves that region, backups included.",
  },
  {
    q: "How do I move my data from another tool?",
    a: "Import a CSV from the settings page, or use the API. On Enterprise, our team will do the move for you.",
  },
]

export function Faq01() {
  return (
    <div className="grid w-full max-w-4xl gap-8 md:grid-cols-[1fr_2fr]">
      <div className="flex flex-col gap-3">
        <h2 className="font-heading text-2xl font-semibold tracking-tight">
          Frequently asked questions
        </h2>
        <p className="text-muted-foreground">
          Can&apos;t find what you&apos;re looking for? Our team answers within
          a day.
        </p>
        <a
          href="#"
          className={buttonVariants({
            variant: "outline",
            className: "self-start",
          })}
        >
          Contact support
        </a>
      </div>
      <Accordion>
        {questions.map((item) => (
          <AccordionItem key={item.q} value={item.q}>
            <AccordionTrigger>{item.q}</AccordionTrigger>
            <AccordionContent>{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}
