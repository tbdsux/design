import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/registry/default/ui/breadcrumb"
import { DirectionProvider } from "@/registry/default/ui/direction"
import { Label } from "@/registry/default/ui/label"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/registry/default/ui/pagination"
import { RadioGroup, RadioGroupItem } from "@/registry/default/ui/radio-group"
import { Slider } from "@/registry/default/ui/slider"
import { Switch } from "@/registry/default/ui/switch"

export default function DirectionRtl() {
  return (
    <DirectionProvider direction="rtl">
      <div dir="rtl" lang="ar" className="flex w-full max-w-sm flex-col gap-6">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">الرئيسية</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">المكونات</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>الاتجاه</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <RadioGroup defaultValue="comfortable" className="w-fit">
          <div className="flex items-center gap-3">
            <RadioGroupItem value="default" id="direction-rtl-1" />
            <Label htmlFor="direction-rtl-1">افتراضي</Label>
          </div>
          <div className="flex items-center gap-3">
            <RadioGroupItem value="comfortable" id="direction-rtl-2" />
            <Label htmlFor="direction-rtl-2">مريح</Label>
          </div>
          <div className="flex items-center gap-3">
            <RadioGroupItem value="compact" id="direction-rtl-3" />
            <Label htmlFor="direction-rtl-3">مضغوط</Label>
          </div>
        </RadioGroup>
        <Label>
          <Switch defaultChecked />
          الوضع الداكن
        </Label>
        <Slider defaultValue={[25]} max={100} step={1} aria-label="مستوى الصوت" />
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                text="السابق"
                aria-label="الانتقال إلى الصفحة السابقة"
              />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">1</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive>
                2
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">3</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext
                href="#"
                text="التالي"
                aria-label="الانتقال إلى الصفحة التالية"
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </DirectionProvider>
  )
}
