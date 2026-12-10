"use client"

import * as React from "react"
import { useDirection } from "@base-ui/react/direction-provider"
import { cn } from "cn"
import { domAnimation, LazyMotion, m, useReducedMotion } from "motion/react"

// The gradient is 3x the text's width with the band in its middle third, so
// the sweep starts and ends with the band fully off the text.
const gradient =
  "linear-gradient(90deg, var(--color) 0%, var(--color) 40%, var(--shimmering-color) 50%, var(--color) 60%, var(--color) 100%)"

function ShimmeringText({
  duration = 1.5,
  paused = false,
  className,
  style,
  ...props
}: React.ComponentProps<typeof m.span> & {
  duration?: number
  paused?: boolean
}) {
  const reducedMotion = useReducedMotion()
  const stopped = paused || reducedMotion === true
  // The band sweeps in reading order: left to right, or right to left in RTL.
  const [from, to] =
    useDirection() === "rtl" ? ["0% 0%", "100% 0%"] : ["100% 0%", "0% 0%"]

  return (
    <LazyMotion features={domAnimation}>
      <m.span
        data-slot="shimmering-text"
        initial={{ backgroundPosition: from }}
        animate={{ backgroundPosition: stopped ? to : [from, to] }}
        transition={
          stopped
            ? { duration: duration * 0.5, ease: "easeOut" }
            : {
                duration,
                ease: "easeInOut",
                repeat: Infinity,
                repeatDelay: duration * 0.4,
              }
        }
        className={cn(
          "inline-block bg-size-[300%_100%] bg-no-repeat [--color:var(--color-muted-foreground)] [--shimmering-color:var(--color-foreground)]",
          className
        )}
        style={{
          backgroundImage: gradient,
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          color: "transparent",
          WebkitTextFillColor: "transparent",
          ...style,
        }}
        {...props}
      />
    </LazyMotion>
  )
}

export { ShimmeringText }
