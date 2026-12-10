"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer"
import { cn } from "cn"

import { useIsMobile } from "@/registry/default/hooks/use-mobile"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/default/ui/dialog"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/default/ui/drawer"

// True when the parts render as a drawer.
const ResponsiveDialogContext = React.createContext(false)

function ResponsiveDialog({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  ...props
}: Omit<
  DialogPrimitive.Root.Props,
  "onOpenChange" | "handle" | "actionsRef"
> & {
  onOpenChange?: (
    open: boolean,
    eventDetails:
      | DialogPrimitive.Root.ChangeEventDetails
      | DrawerPrimitive.Root.ChangeEventDetails
  ) => void
}) {
  const isMobile = useIsMobile()
  // Held here, not in the primitive, so an open dialog stays open when the
  // viewport crosses the breakpoint and it becomes a drawer. State inside the
  // content still resets then, since the drawer is a different component.
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)
  const open = openProp ?? uncontrolledOpen

  function handleOpenChange(
    next: boolean,
    eventDetails:
      | DialogPrimitive.Root.ChangeEventDetails
      | DrawerPrimitive.Root.ChangeEventDetails
  ) {
    onOpenChange?.(next, eventDetails)
    if (!eventDetails.isCanceled) setUncontrolledOpen(next)
  }

  return (
    <ResponsiveDialogContext.Provider value={isMobile}>
      {isMobile ? (
        <Drawer
          showSwipeHandle
          open={open}
          onOpenChange={handleOpenChange}
          {...props}
        />
      ) : (
        <Dialog open={open} onOpenChange={handleOpenChange} {...props} />
      )}
    </ResponsiveDialogContext.Provider>
  )
}

// A handle belongs to one primitive, so detached triggers aren't supported.
function ResponsiveDialogTrigger(
  props: Omit<DialogPrimitive.Trigger.Props, "handle">
) {
  const Trigger = React.useContext(ResponsiveDialogContext)
    ? DrawerTrigger
    : DialogTrigger
  return <Trigger {...props} />
}

function ResponsiveDialogClose(props: DialogPrimitive.Close.Props) {
  const Close = React.useContext(ResponsiveDialogContext)
    ? DrawerClose
    : DialogClose
  return <Close {...props} />
}

function ResponsiveDialogContent({
  showCloseButton,
  ...props
}: DialogPrimitive.Popup.Props &
  DrawerPrimitive.Popup.Props & {
    // Dialog only: the drawer closes by swipe instead.
    showCloseButton?: boolean
  }) {
  return React.useContext(ResponsiveDialogContext) ? (
    <DrawerContent {...props} />
  ) : (
    <DialogContent showCloseButton={showCloseButton} {...props} />
  )
}

function ResponsiveDialogHeader(props: React.ComponentProps<"div">) {
  const Header = React.useContext(ResponsiveDialogContext)
    ? DrawerHeader
    : DialogHeader
  return <Header {...props} />
}

// DialogContent pads its children, DrawerContent doesn't, so the body pads
// itself in the drawer and scrolls when the drawer reaches its max height.
function ResponsiveDialogBody({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const isDrawer = React.useContext(ResponsiveDialogContext)
  return (
    <div
      data-slot="responsive-dialog-body"
      className={cn(
        isDrawer && "min-h-0 flex-1 overflow-y-auto p-4",
        className
      )}
      {...props}
    />
  )
}

function ResponsiveDialogFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return React.useContext(ResponsiveDialogContext) ? (
    // Reversed like DialogFooter on small screens, so the last button is on top.
    <DrawerFooter className={cn("flex-col-reverse", className)} {...props} />
  ) : (
    <DialogFooter className={className} {...props} />
  )
}

function ResponsiveDialogTitle(props: DialogPrimitive.Title.Props) {
  const Title = React.useContext(ResponsiveDialogContext)
    ? DrawerTitle
    : DialogTitle
  return <Title {...props} />
}

function ResponsiveDialogDescription(props: DialogPrimitive.Description.Props) {
  const Description = React.useContext(ResponsiveDialogContext)
    ? DrawerDescription
    : DialogDescription
  return <Description {...props} />
}

export {
  ResponsiveDialog,
  ResponsiveDialogBody,
  ResponsiveDialogClose,
  ResponsiveDialogContent,
  ResponsiveDialogDescription,
  ResponsiveDialogFooter,
  ResponsiveDialogHeader,
  ResponsiveDialogTitle,
  ResponsiveDialogTrigger,
}
