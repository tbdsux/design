import { IconPlaceholder } from "@/components/icon-placeholder"
import { Button } from "@/registry/default/ui/button"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardLink,
  CardMedia,
  CardTitle,
} from "@/registry/default/ui/card"

export default function CardLinkExample() {
  return (
    <Card className="w-full max-w-sm">
      <CardMedia className="aspect-video">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
          alt=""
        />
      </CardMedia>
      <CardHeader>
        <CardTitle>
          <CardLink href="#">Hut to hut in the Alps</CardLink>
        </CardTitle>
        <CardDescription>
          A five-day route with a night in a different mountain hut each day.
        </CardDescription>
        <CardAction>
          <Button variant="ghost" size="icon-sm" aria-label="Save for later">
            <IconPlaceholder
              lucide="BookmarkIcon"
              tabler="IconBookmark"
              hugeicons="Bookmark01Icon"
              phosphor="BookmarkSimpleIcon"
              remixicon="RiBookmarkLine"
              aria-hidden="true"
            />
          </Button>
        </CardAction>
      </CardHeader>
      <CardFooter className="text-muted-foreground">8 min read</CardFooter>
    </Card>
  )
}
