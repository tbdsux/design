import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/default/ui/accordion"

const items = [
  {
    value: "billing",
    trigger: "How does billing work?",
    content:
      "We offer monthly and annual subscription plans. Billing is charged at the beginning of each cycle, and you can cancel anytime.",
  },
  {
    value: "security",
    trigger: "Is my data secure?",
    content:
      "Yes. All data is encrypted at rest and in transit, and we run regular third-party security audits.",
  },
  {
    value: "integration",
    trigger: "What integrations do you support?",
    content:
      "We integrate with popular tools including Slack, Zapier, Salesforce and HubSpot. You can also build custom integrations with our REST API and webhooks.",
  },
]

export default function AccordionBorders() {
  return (
    <Accordion defaultValue={["billing"]} className="max-w-lg rounded-lg border">
      {items.map((item) => (
        <AccordionItem
          key={item.value}
          value={item.value}
          className="border-b px-4 last:border-b-0"
        >
          <AccordionTrigger>{item.trigger}</AccordionTrigger>
          <AccordionContent>{item.content}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
