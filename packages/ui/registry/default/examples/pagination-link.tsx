import Link from "next/link"

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/registry/default/ui/pagination"

export default function PaginationLinkExample() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious render={<Link href="?page=1" />} />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink render={<Link href="?page=1" />}>1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink render={<Link href="?page=2" />} isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink render={<Link href="?page=3" />}>3</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext render={<Link href="?page=3" />} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
