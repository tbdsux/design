"use client"

import { useState } from "react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/registry/default/ui/alert-dialog"
import { Button } from "@/registry/default/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card"
import { Field, FieldLabel } from "@/registry/default/ui/field"
import { Input } from "@/registry/default/ui/input"

const workspace = "acme-inc"

export function DeleteAccount01() {
  const [confirm, setConfirm] = useState("")

  return (
    <Card className="w-full max-w-lg ring-destructive/30">
      <CardHeader>
        <CardTitle className="text-lg">Delete workspace</CardTitle>
        <CardDescription>
          This deletes the workspace, its projects and all their data for
          everyone. It can&apos;t be undone.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="list-disc ps-5 text-sm text-muted-foreground">
          <li>12 projects and their deployments</li>
          <li>6 members lose access</li>
          <li>Your Pro subscription is cancelled</li>
        </ul>
      </CardContent>
      <CardFooter className="justify-end">
        <AlertDialog onOpenChange={() => setConfirm("")}>
          <AlertDialogTrigger render={<Button variant="destructive" />}>
            Delete workspace
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete {workspace}?</AlertDialogTitle>
              <AlertDialogDescription>
                Everything in this workspace is deleted for good. Type the
                workspace name to confirm.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <Field>
              <FieldLabel>
                Type <span className="font-mono">{workspace}</span> to confirm
              </FieldLabel>
              <Input
                value={confirm}
                onChange={(event) => setConfirm(event.target.value)}
                autoComplete="off"
              />
            </Field>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              {/* Put your delete call in onClick. */}
              <AlertDialogAction
                variant="destructive"
                disabled={confirm !== workspace}
              >
                Delete workspace
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardFooter>
    </Card>
  )
}
