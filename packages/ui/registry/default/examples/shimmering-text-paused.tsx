"use client"

import * as React from "react"

import { Button } from "@/registry/default/ui/button"
import { ShimmeringText } from "@/registry/default/ui/shimmering-text"

export default function ShimmeringTextPaused() {
  const [done, setDone] = React.useState(false)

  return (
    <div className="flex flex-col items-center gap-4">
      <ShimmeringText paused={done} className="text-sm font-medium">
        {done ? "Thought for 4 seconds" : "Thinking…"}
      </ShimmeringText>
      <Button variant="outline" size="sm" onClick={() => setDone(!done)}>
        {done ? "Start again" : "Finish"}
      </Button>
    </div>
  )
}
