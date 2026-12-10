"use client"

import * as React from "react"
import parsePhoneNumber, {
  AsYouType,
  getCountries,
  getCountryCallingCode,
  type CountryCode,
} from "libphonenumber-js"

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@/registry/default/ui/combobox"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/registry/default/ui/input-group"

type Country = { code: CountryCode; name: string; callingCode: string }

const onlyDigits = (text: string) => text.replace(/\D/g, "")

// Regional indicator letters, which most systems draw as the country's flag.
function flag(code: string) {
  return String.fromCodePoint(
    ...[...code].map((letter) => 0x1f1a5 + letter.charCodeAt(0))
  )
}

// The country a number is from, or `fallback` while it can't tell yet.
function countryOf(number: string, fallback: CountryCode) {
  const typer = new AsYouType()
  typer.input(number)
  const callingCode = typer.getCallingCode()
  if (typer.getCountry()) return typer.getCountry()!
  if (!callingCode || getCountryCallingCode(fallback) === callingCode) {
    return fallback
  }
  return (
    getCountries().find((c) => getCountryCallingCode(c) === callingCode) ??
    fallback
  )
}

// The digits to show for a stored number, with the trunk prefix, like "020" in the UK.
function nationalDigits(value: string, country: CountryCode) {
  if (!value) return ""
  const parsed = parsePhoneNumber(value, country)
  if (parsed) return onlyDigits(parsed.formatNational())
  const typer = new AsYouType()
  typer.input(value)
  return typer.getNationalNumber()
}

// E.164, such as "+14155552671". Text that starts with "+" carries its own country.
function toValue(typed: string, country: CountryCode) {
  if (!onlyDigits(typed)) return ""
  const typer = new AsYouType(typed.startsWith("+") ? undefined : country)
  typer.input(typed)
  return typer.getNumberValue() ?? ""
}

// Sets a ref the way React does, so our ref and the caller's both get the node.
function setRef<T>(ref: React.Ref<T> | undefined, node: T | null) {
  if (typeof ref === "function") ref(node)
  else if (ref) ref.current = node
}

function PhoneInput({
  value: valueProp,
  defaultValue = "",
  onValueChange,
  defaultCountry = "US",
  locale = "en",
  name,
  disabled,
  className,
  ref,
  ...props
}: Omit<
  React.ComponentProps<"input">,
  "value" | "defaultValue" | "onChange" | "type" | "size"
> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  defaultCountry?: CountryCode
  locale?: string
}) {
  const [picked, setPicked] = React.useState(() =>
    countryOf(valueProp ?? defaultValue, defaultCountry)
  )
  // Digits as typed, with a leading "+" while the number is written with its country code.
  const [typed, setTyped] = React.useState(() =>
    nationalDigits(valueProp ?? defaultValue, picked)
  )
  const international = typed.startsWith("+")
  const country = international ? countryOf(typed, picked) : picked
  const value = toValue(typed, picked)

  // A value set from outside, such as a form reset, replaces what was typed.
  const [synced, setSynced] = React.useState(valueProp)
  if (valueProp !== undefined && valueProp !== synced) {
    const next = countryOf(valueProp, picked)
    setSynced(valueProp)
    setPicked(next)
    setTyped(nationalDigits(valueProp, next))
  }

  const update = (nextTyped: string, nextPicked: CountryCode) => {
    const next = toValue(nextTyped, nextPicked)
    setTyped(nextTyped)
    setPicked(nextPicked)
    setSynced(next)
    if (next !== value) onValueChange?.(next)
  }

  const countries = React.useMemo(() => {
    const names = new Intl.DisplayNames([locale], { type: "region" })
    return getCountries()
      .map((code) => ({
        code,
        name: names.of(code) ?? code,
        callingCode: getCountryCallingCode(code),
      }))
      .sort((a, b) => a.name.localeCompare(b.name, locale))
  }, [locale])
  const selected = countries.find((c) => c.code === country)!

  const display = new AsYouType(international ? undefined : country).input(
    typed
  )

  // Formatting moves the caret to the end; put it back after the same digit.
  const inputRef = React.useRef<HTMLInputElement>(null)
  const mergedRef = React.useCallback(
    (node: HTMLInputElement | null) => {
      inputRef.current = node
      setRef(ref, node)
    },
    [ref]
  )
  const caretRef = React.useRef<number | null>(null)
  React.useLayoutEffect(() => {
    const input = inputRef.current
    const caret = caretRef.current
    if (!input || caret === null || document.activeElement !== input) return
    caretRef.current = null
    let position = display.startsWith("+") ? 1 : 0
    for (let seen = 0; position < display.length && seen < caret; position++) {
      if (/\d/.test(display[position])) seen++
    }
    input.setSelectionRange(position, position)
  }, [display])

  return (
    <InputGroup data-slot="phone-input" className={className}>
      <InputGroupAddon align="inline-start">
        <Combobox<Country>
          items={countries}
          value={selected}
          onValueChange={(next) => {
            if (!next) return
            // Picking a country ends "+" mode and keeps the number's own digits.
            const typer = new AsYouType()
            typer.input(typed)
            update(international ? typer.getNationalNumber() : typed, next.code)
          }}
          itemToStringLabel={(c) => `${c.name} +${c.callingCode}`}
          isItemEqualToValue={(a, b) => a.code === b.code}
          disabled={disabled}
        >
          <ComboboxTrigger
            render={<InputGroupButton size="sm" />}
            aria-label={`Country: ${selected.name}, +${selected.callingCode}`}
            className="tabular-nums"
          >
            <span aria-hidden="true">{flag(country)}</span>+
            {selected.callingCode}
          </ComboboxTrigger>
          <ComboboxContent className="w-72">
            <ComboboxInput
              showTrigger={false}
              placeholder="Search countries"
              aria-label="Search countries"
            />
            <ComboboxEmpty>No country found.</ComboboxEmpty>
            <ComboboxList>
              {(c: Country) => (
                <ComboboxItem key={c.code} value={c}>
                  <span aria-hidden="true">{flag(c.code)}</span>
                  <span className="flex-1 truncate">{c.name}</span>
                  <span className="text-muted-foreground tabular-nums">
                    +{c.callingCode}
                  </span>
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </InputGroupAddon>
      <InputGroupInput
        ref={mergedRef}
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        value={display}
        disabled={disabled}
        className="tabular-nums"
        onChange={(event) => {
          const text = event.target.value
          const caret = event.target.selectionStart ?? text.length
          const plus = text.trimStart().startsWith("+")
          let nextDigits = onlyDigits(text)
          let digitsBeforeCaret = onlyDigits(text.slice(0, caret)).length
          // Deleting a space or bracket deletes the digit before it; else it comes straight back.
          if (
            nextDigits === onlyDigits(typed) &&
            text.length < display.length &&
            digitsBeforeCaret > 0
          ) {
            nextDigits =
              nextDigits.slice(0, digitsBeforeCaret - 1) +
              nextDigits.slice(digitsBeforeCaret)
            digitsBeforeCaret--
          }
          caretRef.current = digitsBeforeCaret
          const nextTyped = (plus ? "+" : "") + nextDigits
          // A number with "+", typed or pasted, picks its own country.
          update(nextTyped, plus ? countryOf(nextTyped, picked) : picked)
        }}
        {...props}
      />
      {name && (
        <input type="hidden" name={name} value={value} disabled={disabled} />
      )}
    </InputGroup>
  )
}

export { PhoneInput }
