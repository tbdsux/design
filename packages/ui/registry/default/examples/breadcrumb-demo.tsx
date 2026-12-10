import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/registry/default/ui/breadcrumb"

export default function BreadcrumbDemo() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>
          <IconPlaceholder
            lucide="SlashIcon"
            tabler="IconSlash"
            hugeicons="SlashIcon"
            phosphor="LineSegmentIcon"
            remixicon="RiArrowRightSLine"
            aria-hidden="true"
          />
        </BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbEllipsis />
        </BreadcrumbItem>
        <BreadcrumbSeparator>
          <IconPlaceholder
            lucide="SlashIcon"
            tabler="IconSlash"
            hugeicons="SlashIcon"
            phosphor="LineSegmentIcon"
            remixicon="RiArrowRightSLine"
            aria-hidden="true"
          />
        </BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Components</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>
          <IconPlaceholder
            lucide="SlashIcon"
            tabler="IconSlash"
            hugeicons="SlashIcon"
            phosphor="LineSegmentIcon"
            remixicon="RiArrowRightSLine"
            aria-hidden="true"
          />
        </BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
