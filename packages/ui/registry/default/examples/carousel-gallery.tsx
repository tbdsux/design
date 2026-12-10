"use client"

import Image from "next/image"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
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

export default function CarouselGallery() {
  return (
    <Carousel aria-label="Photo gallery" className="w-full max-w-md">
      <div className="relative">
        <CarouselContent>
          {photos.map((photo, index) => (
            <CarouselItem
              key={photo.src}
              aria-label={`${index + 1} of ${photos.length}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={800}
                height={600}
                unoptimized
                className="aspect-4/3 w-full rounded-lg object-cover"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious variant="secondary" className="inset-s-3" />
        <CarouselNext variant="secondary" className="inset-e-3" />
      </div>
      <Thumbnails />
    </Carousel>
  )
}

function Thumbnails() {
  const { selectedIndex, scrollTo } = useCarousel()

  return (
    <div className="mt-2 grid grid-cols-5 gap-2">
      {photos.map((photo, index) => (
        <button
          key={photo.src}
          type="button"
          aria-label={`Show photo ${index + 1}`}
          aria-current={index === selectedIndex || undefined}
          data-active={index === selectedIndex || undefined}
          onClick={() => scrollTo(index)}
          className="cursor-pointer overflow-hidden rounded-md opacity-50 ring-offset-2 ring-offset-background transition-opacity outline-none hover:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50 data-active:opacity-100 data-active:ring-2 data-active:ring-foreground"
        >
          <Image
            src={photo.src}
            alt=""
            width={160}
            height={160}
            unoptimized
            className="aspect-square w-full object-cover"
          />
        </button>
      ))}
    </div>
  )
}
