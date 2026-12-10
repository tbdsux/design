import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card"

export default function CardSpacing() {
  return (
    <Card className="w-full max-w-sm [--card-spacing:--spacing(6)]">
      <CardHeader>
        <CardTitle>Terms of service</CardTitle>
        <CardDescription>Last updated on March 2.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="-mx-(--card-spacing) border-y bg-muted/50 px-(--card-spacing) py-3 text-muted-foreground">
          This block uses negative margins to reach the card edges.
        </div>
      </CardContent>
    </Card>
  )
}
