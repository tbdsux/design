import { Card, CardContent } from "@/registry/default/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
} from "@/registry/default/ui/carousel"

export default function CarouselDotsExample() {
  return (
    <Carousel aria-label="Numbers" className="w-full max-w-xs">
      <CarouselContent>
        {Array.from({ length: 5 }).map((_, index) => (
          <CarouselItem key={index} aria-label={`${index + 1} of 5`}>
            <Card>
              <CardContent className="flex aspect-square items-center justify-center p-6">
                <span className="text-4xl font-semibold">{index + 1}</span>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselDots className="mt-2" />
    </Carousel>
  )
}
