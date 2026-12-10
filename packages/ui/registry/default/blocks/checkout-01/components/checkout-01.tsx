"use client"

import { useState } from "react"

import { Button } from "@/registry/default/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/registry/default/ui/field"
import { Form } from "@/registry/default/ui/form"
import { Input } from "@/registry/default/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/registry/default/ui/input-group"
import { RadioGroup, RadioGroupItem } from "@/registry/default/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select"
import { Separator } from "@/registry/default/ui/separator"

// Amounts are integer cents, so sums never pick up floating-point error.
const items = [
  {
    id: "shirt",
    name: "Linen shirt",
    variant: "Sand / M",
    quantity: 1,
    price: 6800,
  },
  {
    id: "tote",
    name: "Canvas tote",
    variant: "Natural",
    quantity: 2,
    price: 2400,
  },
  {
    id: "socks",
    name: "Wool socks",
    variant: "Charcoal / L",
    quantity: 3,
    price: 1200,
  },
]

const shippingMethods = {
  standard: { label: "Standard", description: "5–7 business days", price: 0 },
  express: { label: "Express", description: "2–3 business days", price: 1500 },
  overnight: {
    label: "Overnight",
    description: "Next business day",
    price: 3500,
  },
}

type ShippingMethod = keyof typeof shippingMethods

const countries = [
  { label: "United States", value: "US" },
  { label: "Canada", value: "CA" },
  { label: "United Kingdom", value: "GB" },
  { label: "Germany", value: "DE" },
  { label: "Australia", value: "AU" },
]

// A flat sample rate. Real tax depends on the address, so get it from your tax provider.
const TAX_RATE = 0.08

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
})

const money = (cents: number) => currency.format(cents / 100)
const shippingPrice = (cents: number) => (cents === 0 ? "Free" : money(cents))

const subtotal = items.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0
)
const tax = Math.round(subtotal * TAX_RATE)

export function Checkout01() {
  const [method, setMethod] = useState<ShippingMethod>("standard")
  const shipping = shippingMethods[method].price
  const total = subtotal + shipping + tax

  return (
    <div className="grid w-full max-w-4xl items-start gap-8 md:grid-cols-5">
      {/* Put your payment call here. Use your provider's hosted card fields so card numbers never reach your server. */}
      <Form id="checkout-01" onFormSubmit={() => {}} className="md:col-span-3">
        <FieldGroup>
          <FieldSet>
            <FieldLegend>Contact</FieldLegend>
            <Field name="email">
              <FieldLabel>Email</FieldLabel>
              <Input
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
              />
              <FieldError />
            </Field>
          </FieldSet>
          <FieldSeparator />
          <FieldSet>
            <FieldLegend>Shipping address</FieldLegend>
            <FieldGroup>
              <Field name="country">
                <FieldLabel>Country</FieldLabel>
                <Select
                  items={countries}
                  defaultValue="US"
                  autoComplete="shipping country"
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((country) => (
                      <SelectItem key={country.value} value={country.value}>
                        {country.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field name="name">
                <FieldLabel>Full name</FieldLabel>
                <Input required autoComplete="shipping name" />
                <FieldError />
              </Field>
              <Field name="address">
                <FieldLabel>Address</FieldLabel>
                <Input required autoComplete="shipping address-line1" />
                <FieldError />
              </Field>
              <div className="grid gap-4 sm:grid-cols-3">
                <Field name="city">
                  <FieldLabel>City</FieldLabel>
                  <Input required autoComplete="shipping address-level2" />
                  <FieldError />
                </Field>
                <Field name="region">
                  <FieldLabel>State</FieldLabel>
                  <Input autoComplete="shipping address-level1" />
                </Field>
                <Field name="postalCode">
                  <FieldLabel>ZIP code</FieldLabel>
                  <Input required autoComplete="shipping postal-code" />
                  <FieldError />
                </Field>
              </div>
            </FieldGroup>
          </FieldSet>
          <FieldSeparator />
          <FieldSet>
            <FieldLegend>Shipping method</FieldLegend>
            <RadioGroup
              name="shipping"
              value={method}
              onValueChange={setMethod}
            >
              {Object.entries(shippingMethods).map(([value, option]) => (
                <FieldLabel key={value} htmlFor={`checkout-01-${value}`}>
                  <Field orientation="horizontal">
                    <RadioGroupItem value={value} id={`checkout-01-${value}`} />
                    <FieldContent>
                      <FieldTitle>{option.label}</FieldTitle>
                      <FieldDescription>{option.description}</FieldDescription>
                    </FieldContent>
                    <span className="text-sm font-medium tabular-nums">
                      {shippingPrice(option.price)}
                    </span>
                  </Field>
                </FieldLabel>
              ))}
            </RadioGroup>
          </FieldSet>
          <FieldSeparator />
          <FieldSet>
            <FieldLegend>Payment</FieldLegend>
            <FieldGroup>
              <Field name="cardNumber">
                <FieldLabel>Card number</FieldLabel>
                <Input
                  required
                  inputMode="numeric"
                  autoComplete="cc-number"
                  placeholder="1234 1234 1234 1234"
                />
                <FieldError />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field name="expiry">
                  <FieldLabel>Expiry</FieldLabel>
                  <Input
                    required
                    inputMode="numeric"
                    autoComplete="cc-exp"
                    placeholder="MM / YY"
                  />
                  <FieldError />
                </Field>
                <Field name="cvc">
                  <FieldLabel>CVC</FieldLabel>
                  <Input
                    required
                    inputMode="numeric"
                    autoComplete="cc-csc"
                    maxLength={4}
                    placeholder="123"
                  />
                  <FieldError />
                </Field>
              </div>
            </FieldGroup>
          </FieldSet>
        </FieldGroup>
      </Form>
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle className="text-lg">Order summary</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <ul className="flex flex-col gap-3">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between gap-4">
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-muted-foreground">
                    {item.variant} · Qty {item.quantity}
                  </p>
                </div>
                <span className="tabular-nums">
                  {money(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
          <Separator />
          {/* Check the code with your API here, then show the discount in the totals. */}
          <Form onFormSubmit={() => {}}>
            <Field name="discountCode">
              <FieldLabel>Discount code</FieldLabel>
              <InputGroup>
                <InputGroupInput required autoComplete="off" />
                <InputGroupAddon align="inline-end">
                  <InputGroupButton type="submit">Apply</InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
              <FieldError />
            </Field>
          </Form>
          <Separator />
          <dl className="flex flex-col gap-2">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Subtotal</dt>
              <dd className="tabular-nums">{money(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Shipping</dt>
              <dd className="tabular-nums">{shippingPrice(shipping)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Tax</dt>
              <dd className="tabular-nums">{money(tax)}</dd>
            </div>
            <div className="flex justify-between border-t pt-3 text-base font-medium">
              <dt>Total</dt>
              <dd className="tabular-nums">{money(total)}</dd>
            </div>
          </dl>
        </CardContent>
        <CardFooter>
          {/* Lives outside the checkout form, so `form` ties it back to it. */}
          <Button type="submit" form="checkout-01" size="lg" className="w-full">
            Pay {money(total)}
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
