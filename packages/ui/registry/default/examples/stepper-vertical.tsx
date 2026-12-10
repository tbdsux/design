import {
  Stepper,
  StepperContent,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperTitle,
} from "@/registry/default/ui/stepper"

const steps = [
  { title: "Order placed", description: "We've received your order." },
  { title: "Packed", description: "Your items are boxed and labeled." },
  { title: "Shipped", description: "On its way with the carrier." },
  { title: "Delivered", description: "Expected Friday." },
]

export default function StepperVertical() {
  return (
    <Stepper
      value={3}
      orientation="vertical"
      aria-label="Order progress"
      className="max-w-xs"
    >
      {steps.map((step, index) => (
        <StepperItem key={step.title} step={index + 1}>
          <StepperIndicator />
          <StepperContent>
            <StepperTitle>{step.title}</StepperTitle>
            <StepperDescription>{step.description}</StepperDescription>
          </StepperContent>
        </StepperItem>
      ))}
    </Stepper>
  )
}
