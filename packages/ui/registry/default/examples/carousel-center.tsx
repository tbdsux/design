"use client"

import Image from "next/image"
import { cn } from "cn"

import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  useCarousel,
} from "@/registry/default/ui/carousel"

const photos = [
  {
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    alt: "Mountain peaks rising above a sea of clouds",
  },
  {
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80",
    alt: "A glass-walled office corridor",
  },
  {
    src: "https://images.unsplash.com/photo-1465869185982-5a1a7522cbcb?w=800&q=80",
    alt: "A bicycle leaning on a wall in a narrow street",
  },
  {
    src: "https://images.unsplash.com/photo-1548516173-3cabfa4607e9?w=800&q=80",
    alt: "A staircase climbing toward a pale sky",
  },
  {
    src: "https://images.unsplash.com/photo-1494337480532-3725c85fd2ab?w=800&q=80",
    alt: "Looking up at a jagged building facade",
  },
]

export default function CarouselCenter() {
  return (
    <Carousel
      aria-label="Featured photos"
      opts={{ align: "center", loop: true }}
      className="w-full max-w-md"
    >
      <Slides />
      <CarouselDots className="mt-2" />
    </Carousel>
  )
}

function Slides() {
  const { selectedIndex } = useCarousel()

  return (
    <CarouselContent>
      {photos.map((photo, index) => (
        <CarouselItem
          key={photo.src}
          aria-label={`${index + 1} of ${photos.length}`}
          className="basis-3/4"
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            width={800}
            height={600}
            unoptimized
            className={cn(
              "aspect-4/3 w-full rounded-xl object-cover transition-[scale,opacity] duration-300",
              index !== selectedIndex && "scale-90 opacity-50"
            )}
          />
        </CarouselItem>
      ))}
    </CarouselContent>
  )
}
