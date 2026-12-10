import { Button } from "@/registry/default/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card"
import { Input } from "@/registry/default/ui/input"

const densities = ["compact", "default", "comfortable"] as const

export default function ThemeDensity() {
  return (
    <div className="grid w-full items-start gap-4 lg:grid-cols-3">
      {densities.map((density) => (
        <Card key={density} data-density={density}>
          <CardHeader>
            <CardTitle className="capitalize">{density}</CardTitle>
            <CardDescription>Invite a teammate by email.</CardDescription>
          </CardHeader>
          <CardContent className="flex gap-2">
            <Input
              type="email"
              placeholder="Email"
              aria-label={`Email, ${density}`}
            />
            <Button>Invite</Button>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
