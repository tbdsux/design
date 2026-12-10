"use client"

import { toast } from "sonner"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Marker, MarkerContent, MarkerIcon } from "@/registry/default/ui/marker"

export default function MarkerLinkButtonDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8 py-12">
      <Marker render={<a href="#links-and-buttons" />}>
        <MarkerIcon>
          <IconPlaceholder
            lucide="GitBranchIcon"
            tabler="IconGitBranch"
            hugeicons="GitBranchIcon"
            phosphor="GitBranchIcon"
            remixicon="RiGitBranchLine"
            aria-hidden="true"
          />
        </MarkerIcon>
        <MarkerContent>View the pull request</MarkerContent>
      </Marker>
      <Marker
        render={
          <button
            type="button"
            className="transition-colors hover:text-foreground"
            onClick={() => toast("You clicked the revert button")}
          />
        }
      >
        <MarkerIcon>
          <IconPlaceholder
            lucide="RotateCcwIcon"
            tabler="IconRotate"
            hugeicons="RotateLeft01Icon"
            phosphor="ArrowCounterClockwiseIcon"
            remixicon="RiResetLeftLine"
            aria-hidden="true"
          />
        </MarkerIcon>
        <MarkerContent>Revert this change</MarkerContent>
      </Marker>
    </div>
  )
}
