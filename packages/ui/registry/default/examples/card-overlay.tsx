import {
  Card,
  CardDescription,
  CardHeader,
  CardMedia,
  CardOverlay,
  CardTitle,
} from "@/registry/default/ui/card"

export default function CardOverlayExample() {
  return (
    <Card className="w-full max-w-xs">
      <CardMedia className="aspect-4/5">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
          alt="Mountain peaks rising above a sea of clouds"
        />
        <CardOverlay>
          <CardHeader>
            <CardTitle>Hut to hut in the Alps</CardTitle>
            <CardDescription>Five days, 62 km, hard</CardDescription>
          </CardHeader>
        </CardOverlay>
      </CardMedia>
    </Card>
  )
}
