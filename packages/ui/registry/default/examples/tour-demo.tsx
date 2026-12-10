"use client"

import * as React from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Button } from "@/registry/default/ui/button"
import { Input } from "@/registry/default/ui/input"
import { Tour, TourTrigger, type TourStep } from "@/registry/default/ui/tour"

export default function TourDemo() {
  const search = React.useRef<HTMLInputElement>(null)
  const create = React.useRef<HTMLButtonElement>(null)
  const help = React.useRef<HTMLButtonElement>(null)

  const steps: TourStep[] = [
    {
      target: search,
      title: "Search everything",
      description: "Find projects, people and files from one box.",
    },
    {
      target: create,
      title: "Start a project",
      description: "Begin from a template or a blank page.",
    },
    {
      target: help,
      title: "Get help",
      description: "Docs, keyboard shortcuts and support live here.",
      align: "end",
    },
  ]

  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-8">
      <div className="flex w-full items-center gap-2 rounded-xl border p-2">
        <Input
          ref={search}
          type="search"
          placeholder="Search"
          aria-label="Search"
          className="max-w-48"
        />
        <Button ref={create} size="sm">
          New project
        </Button>
        <Button
          ref={help}
          variant="ghost"
          size="icon-sm"
          aria-label="Help"
          className="ms-auto"
        >
          <IconPlaceholder
            lucide="CircleHelpIcon"
            tabler="IconHelpCircle"
            hugeicons="HelpCircleIcon"
            phosphor="QuestionIcon"
            remixicon="RiQuestionLine"
            aria-hidden="true"
          />
        </Button>
      </div>
      <Tour steps={steps}>
        <TourTrigger render={<Button variant="outline" />}>
          Start the tour
        </TourTrigger>
      </Tour>
    </div>
  )
}
