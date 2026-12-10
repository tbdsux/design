"use client"

import Image from "next/image"
import { cn } from "cn"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/registry/default/ui/avatar"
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
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
    alt: "Mountain peaks rising above a sea of clouds",
  },
  {
    src: "https://images.unsplash.com/photo-1465869185982-5a1a7522cbcb?w=600&q=80",
    alt: "A bicycle leaning on a wall in a narrow street",
  },
  {
    src: "https://images.unsplash.com/photo-1548516173-3cabfa4607e9?w=600&q=80",
    alt: "A staircase climbing toward a pale sky",
  },
  {
    src: "https://images.unsplash.com/photo-1494337480532-3725c85fd2ab?w=600&q=80",
    alt: "Looking up at a jagged building facade",
  },
]

export default function CarouselStories() {
  return (
    <Carousel
      aria-label="Story by shadcn"
      className="aspect-9/16 w-full max-w-72 overflow-hidden rounded-xl bg-black"
    >
      <CarouselContent className="ms-0">
        {photos.map((photo, index) => (
          <CarouselItem
            key={photo.src}
            aria-label={`${index + 1} of ${photos.length}`}
            className="ps-0"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={600}
              height={1067}
              unoptimized
              className="aspect-9/16 w-full object-cover"
            />
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="pointer-events-none absolute inset-x-0 top-0 bg-linear-to-b from-black/60 to-transparent px-2 pt-1 pb-8 text-white">
        <StoryPills />
        <div className="flex items-center gap-2 px-1">
          <Avatar size="sm">
            <AvatarImage src="https://github.com/shadcn.png" alt="" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <span className="text-sm font-semibold">shadcn</span>
          <span className="text-sm text-white/70">2h</span>
        </div>
      </div>
      <CarouselPrevious variant="secondary" className="inset-s-2" />
      <CarouselNext variant="secondary" className="inset-e-2" />
    </Carousel>
  )
}

// One pill per slide. Pills up to the current slide are filled, like stories.
function StoryPills() {
  const { snapCount, selectedIndex, scrollTo } = useCarousel()

  return (
    <div className="pointer-events-auto flex gap-1">
      {Array.from({ length: snapCount }, (_, index) => (
        <button
          key={index}
          type="button"
          aria-label={`Go to slide ${index + 1}`}
          aria-current={index === selectedIndex || undefined}
          onClick={() => scrollTo(index)}
          className="flex h-6 flex-1 cursor-pointer items-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <span
            className={cn(
              "h-0.5 w-full rounded-full bg-white/40 transition-colors",
              index <= selectedIndex && "bg-white"
            )}
          />
        </button>
      ))}
    </div>
  )
}
