import { Rating } from "@/registry/default/ui/rating"

export default function RatingDemo() {
  return (
    <div className="flex flex-col items-center gap-2">
      <span id="rating-demo-label" className="text-sm font-medium">
        Rate this article
      </span>
      <Rating defaultValue={3} aria-labelledby="rating-demo-label" />
    </div>
  )
}
