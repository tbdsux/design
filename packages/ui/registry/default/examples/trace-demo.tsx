import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/registry/default/ui/trace"

export default function TraceDemo() {
  return (
    <div className="w-full max-w-sm">
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceTitle>Worked for 38s</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <Trace>
            <TraceLine>
              <TraceIcon>
                <IconPlaceholder
                  lucide="SearchIcon"
                  tabler="IconSearch"
                  hugeicons="Search01Icon"
                  phosphor="MagnifyingGlassIcon"
                  remixicon="RiSearchLine"
                  aria-hidden="true"
                />
              </TraceIcon>
              <TraceTitle>Searched for “deploy timeout”</TraceTitle>
              <TraceDescription>12 results</TraceDescription>
            </TraceLine>
            <TraceCollapsible>
              <TraceCollapsibleTrigger>
                <TraceLine>
                  <TraceIcon>
                    <IconPlaceholder
                      lucide="FileTextIcon"
                      tabler="IconFileText"
                      hugeicons="File02Icon"
                      phosphor="FileTextIcon"
                      remixicon="RiFileTextLine"
                      aria-hidden="true"
                    />
                  </TraceIcon>
                  <TraceTitle>Read vercel.json</TraceTitle>
                </TraceLine>
              </TraceCollapsibleTrigger>
              <TraceCollapsibleContent>
                The build step has no cache key, so every deploy reinstalls
                dependencies from scratch.
              </TraceCollapsibleContent>
            </TraceCollapsible>
            <TraceLine>
              <TraceIcon>
                <IconPlaceholder
                  lucide="CircleCheckIcon"
                  tabler="IconCircleCheck"
                  hugeicons="CheckmarkCircle02Icon"
                  phosphor="CheckCircleIcon"
                  remixicon="RiCheckboxCircleLine"
                  aria-hidden="true"
                />
              </TraceIcon>
              <TraceTitle>Added a cache key</TraceTitle>
            </TraceLine>
            <TraceLine status="running">
              <TraceIcon>
                <IconPlaceholder
                  lucide="LoaderCircleIcon"
                  tabler="IconLoader2"
                  hugeicons="Loading03Icon"
                  phosphor="SpinnerIcon"
                  remixicon="RiLoader4Line"
                  aria-hidden="true"
                  className="animate-spin"
                />
              </TraceIcon>
              <TraceTitle>Running the build again</TraceTitle>
            </TraceLine>
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </div>
  )
}
