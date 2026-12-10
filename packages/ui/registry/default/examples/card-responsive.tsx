import { Button } from "@/registry/default/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardMedia,
  CardTitle,
} from "@/registry/default/ui/card"

export default function CardResponsive() {
  return (
    <div className="flex w-full flex-col items-center gap-6">
      <TripCard className="w-full max-w-lg" />
      <TripCard className="w-full max-w-xs" />
    </div>
  )
}

function TripCard({ className }: { className?: string }) {
  return (
    <Card orientation="responsive" className={className}>
      <CardMedia className="aspect-video">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
          alt="Mountain peaks rising above a sea of clouds"
        />
      </CardMedia>
      <CardHeader>
        <CardTitle>Hut to hut in the Alps</CardTitle>
        <CardDescription>
          A five-day route with a night in a different mountain hut each day.
        </CardDescription>
      </CardHeader>
      <CardFooter className="justify-between">
        <span className="text-muted-foreground">8 min read</span>
        <Button variant="outline" size="sm">
          Read
        </Button>
      </CardFooter>
    </Card>
  )
}
