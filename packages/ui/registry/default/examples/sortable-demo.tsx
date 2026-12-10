"use client"

import * as React from "react"

import {
  Sortable,
  SortableHandle,
  SortableItem,
} from "@/registry/default/ui/sortable"

export default function SortableDemo() {
  const [tasks, setTasks] = React.useState([
    { id: "research", title: "Research competitors" },
    { id: "wireframes", title: "Sketch the wireframes" },
    { id: "copy", title: "Write the landing page copy" },
    { id: "review", title: "Review with the team" },
    { id: "ship", title: "Ship it" },
  ])

  return (
    <Sortable value={tasks} onValueChange={setTasks}>
      <ol
        aria-label="Launch plan"
        className="flex w-full max-w-xs flex-col gap-2"
      >
        {tasks.map((task, index) => (
          <SortableItem
            key={task.id}
            id={task.id}
            index={index}
            label={task.title}
          >
            <SortableHandle />
            {task.title}
          </SortableItem>
        ))}
      </ol>
    </Sortable>
  )
}
