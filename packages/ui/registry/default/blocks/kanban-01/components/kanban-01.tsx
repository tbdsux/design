"use client"

import { useState } from "react"

import { Avatar, AvatarFallback } from "@/registry/default/ui/avatar"
import { Badge } from "@/registry/default/ui/badge"
import {
  Kanban,
  KanbanCard,
  KanbanColumn,
  KanbanColumnContent,
  KanbanColumnTitle,
} from "@/registry/default/ui/kanban"
import { SortableHandle } from "@/registry/default/ui/sortable"

const labels = {
  bug: { text: "Bug", tone: "destructive" },
  feature: { text: "Feature", tone: "info" },
  chore: { text: "Chore", tone: "neutral" },
} as const

type Task = {
  id: string
  title: string
  label: keyof typeof labels
  assignee: string
}

export function Kanban01() {
  const [columns, setColumns] = useState<Record<string, Task[]>>({
    Backlog: [
      {
        id: "t1",
        title: "Export reports as CSV",
        label: "feature",
        assignee: "AL",
      },
      {
        id: "t2",
        title: "Upgrade to the new billing API",
        label: "chore",
        assignee: "GH",
      },
    ],
    "In progress": [
      {
        id: "t3",
        title: "Export times out above 10k rows",
        label: "bug",
        assignee: "AT",
      },
      {
        id: "t4",
        title: "Search across projects",
        label: "feature",
        assignee: "AL",
      },
    ],
    "In review": [
      {
        id: "t5",
        title: "Sign in with passkeys",
        label: "feature",
        assignee: "KJ",
      },
    ],
    Done: [
      { id: "t6", title: "Dark mode charts", label: "feature", assignee: "GH" },
    ],
  })

  return (
    <div className="w-full overflow-x-auto">
      <Kanban value={columns} onValueChange={setColumns}>
        {Object.entries(columns).map(([column, tasks]) => (
          <KanbanColumn key={column} id={column} className="w-64 shrink-0">
            <KanbanColumnTitle>
              {column}
              <Badge variant="secondary">{tasks.length}</Badge>
            </KanbanColumnTitle>
            <KanbanColumnContent>
              {tasks.map((task, index) => (
                <KanbanCard
                  key={task.id}
                  id={task.id}
                  index={index}
                  label={task.title}
                  className="items-start"
                >
                  <SortableHandle />
                  <div className="flex flex-1 flex-col gap-2">
                    <span className="font-medium">{task.title}</span>
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" tone={labels[task.label].tone}>
                        {labels[task.label].text}
                      </Badge>
                      <Avatar size="sm">
                        <AvatarFallback>{task.assignee}</AvatarFallback>
                      </Avatar>
                    </div>
                  </div>
                </KanbanCard>
              ))}
            </KanbanColumnContent>
          </KanbanColumn>
        ))}
      </Kanban>
    </div>
  )
}
