"use client"

import * as React from "react"

import { Badge } from "@/registry/default/ui/badge"
import {
  Kanban,
  KanbanCard,
  KanbanColumn,
  KanbanColumnContent,
  KanbanColumnTitle,
} from "@/registry/default/ui/kanban"
import { SortableHandle } from "@/registry/default/ui/sortable"

type Card = { id: string; title: string }

export default function KanbanDemo() {
  const [columns, setColumns] = React.useState<Record<string, Card[]>>({
    "To do": [
      { id: "auth", title: "Add sign in with passkeys" },
      { id: "export", title: "Export reports as CSV" },
      { id: "onboarding", title: "Redo the onboarding emails" },
    ],
    "In progress": [
      { id: "billing", title: "Move billing to the new API" },
      { id: "search", title: "Search across projects" },
    ],
    Done: [],
  })

  return (
    <Kanban value={columns} onValueChange={setColumns}>
      {Object.entries(columns).map(([column, cards]) => (
        <KanbanColumn key={column} id={column}>
          <KanbanColumnTitle>
            {column}
            <Badge variant="secondary">{cards.length}</Badge>
          </KanbanColumnTitle>
          <KanbanColumnContent>
            {cards.map((card, index) => (
              <KanbanCard
                key={card.id}
                id={card.id}
                index={index}
                label={card.title}
              >
                <SortableHandle />
                {card.title}
              </KanbanCard>
            ))}
          </KanbanColumnContent>
        </KanbanColumn>
      ))}
    </Kanban>
  )
}
