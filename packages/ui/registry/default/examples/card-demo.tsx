import { Button } from "@/registry/default/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card"

export default function CardDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Upgrade your plan</CardTitle>
        <CardDescription>Get more seats and priority support.</CardDescription>
      </CardHeader>
      <CardContent>
        Your team is using 9 of 10 seats. Upgrade to add more members.
      </CardContent>
      <CardFooter className="justify-end gap-2 border-t">
        <Button variant="outline">Later</Button>
        <Button>Upgrade</Button>
      </CardFooter>
    </Card>
  )
}
