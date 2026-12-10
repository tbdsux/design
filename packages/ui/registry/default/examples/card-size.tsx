import { Button } from "@/registry/default/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card"

export default function CardSize() {
  return (
    <Card size="sm" className="w-full max-w-xs">
      <CardHeader>
        <CardTitle>Scheduled reports</CardTitle>
        <CardDescription>Sent every Monday at 9:00.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="list-disc pl-4 text-muted-foreground">
          <li>Weekly revenue</li>
          <li>Active users</li>
          <li>Open support tickets</li>
        </ul>
      </CardContent>
      <CardFooter>
        <Button variant="outline" size="sm" className="w-full">
          Manage reports
        </Button>
      </CardFooter>
    </Card>
  )
}
