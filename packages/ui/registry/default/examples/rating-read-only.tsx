import { Rating } from "@/registry/default/ui/rating"

export default function RatingReadOnly() {
  return (
    <div className="flex items-center gap-2">
      <Rating value={4} readOnly aria-label="Average rating" />
      <span className="text-sm text-muted-foreground">4.0 from 128 reviews</span>
    </div>
  )
}
