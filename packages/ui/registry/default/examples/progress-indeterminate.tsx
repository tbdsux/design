import { Progress, ProgressLabel } from "@/registry/default/ui/progress"

export default function ProgressIndeterminate() {
  return (
    <Progress value={null} className="w-full max-w-sm">
      <ProgressLabel>Preparing files</ProgressLabel>
    </Progress>
  )
}
