import Image from "next/image"

import { Masonry } from "@/registry/default/ui/masonry"

const photos = [
  {
    id: "photo-1506905925346-21bda4d32df4",
    alt: "Mountain peaks rising above a sea of clouds",
    height: 520,
  },
  {
    id: "photo-1465869185982-5a1a7522cbcb",
    alt: "A bicycle leaning on a wall in a narrow street",
    height: 300,
  },
  {
    id: "photo-1548516173-3cabfa4607e9",
    alt: "A staircase climbing toward a pale sky",
    height: 600,
  },
  {
    id: "photo-1497366754035-f200968a6e72",
    alt: "A glass-walled office corridor",
    height: 280,
  },
  {
    id: "photo-1494337480532-3725c85fd2ab",
    alt: "Looking up at a jagged building facade",
    height: 460,
  },
  {
    id: "photo-1497215728101-856f4ea42174",
    alt: "A desk with a laptop by a window",
    height: 340,
  },
  {
    id: "photo-1497366811353-6870744d04b2",
    alt: "An open-plan office with plants",
    height: 400,
  },
]

export default function MasonryDemo() {
  return (
    <Masonry className="w-full max-w-2xl grid-cols-2 gap-3 sm:grid-cols-3">
      {photos.map((photo) => (
        <Image
          key={photo.id}
          src={`https://images.unsplash.com/${photo.id}?w=400&h=${photo.height}&fit=crop&q=80`}
          alt={photo.alt}
          width={400}
          height={photo.height}
          unoptimized
          className="w-full rounded-lg bg-muted object-cover"
        />
      ))}
    </Masonry>
  )
}
