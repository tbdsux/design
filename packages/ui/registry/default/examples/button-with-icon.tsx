import { IconPlaceholder } from "@/components/icon-placeholder"
import { Button } from "@/registry/default/ui/button"

export default function ButtonWithIcon() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="outline">
        <IconPlaceholder
          lucide="GitBranchIcon"
          tabler="IconGitBranch"
          hugeicons="GitBranchIcon"
          phosphor="GitBranchIcon"
          remixicon="RiGitBranchLine"
          aria-hidden="true"
          data-icon="inline-start"
        />{" "}
        New branch
      </Button>
      <Button variant="outline">
        Fork{" "}
        <IconPlaceholder
          lucide="GitForkIcon"
          tabler="IconGitFork"
          hugeicons="GitForkIcon"
          phosphor="GitForkIcon"
          remixicon="RiGitForkLine"
          aria-hidden="true"
          data-icon="inline-end"
        />
      </Button>
    </div>
  )
}
