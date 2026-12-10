import { Button } from "@/registry/default/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardMedia,
  CardTitle,
} from "@/registry/default/ui/card"

export default function CardWithImage() {
  return (
    <Card className="w-full max-w-sm">
      <CardMedia className="aspect-video">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
          alt="Mountain peaks rising above a sea of clouds"
        />
      </CardMedia>
      <CardHeader>
        <CardTitle>Alpine weekend</CardTitle>
        <CardDescription>
          Three nights in the mountains from $480.
        </CardDescription>
      </CardHeader>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline">Details</Button>
        <Button>Book</Button>
      </CardFooter>
    </Card>
  )
}
