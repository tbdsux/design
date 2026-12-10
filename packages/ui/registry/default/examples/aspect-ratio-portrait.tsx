import Image from "next/image"

import { AspectRatio } from "@/registry/default/ui/aspect-ratio"

export default function AspectRatioPortrait() {
  return (
    <AspectRatio ratio={9 / 16} className="w-full max-w-40 rounded-lg bg-muted">
      <Image
        src="https://avatar.vercel.sh/shadcn1"
        alt="Photo"
        fill
        unoptimized
        className="rounded-lg object-cover grayscale dark:brightness-20"
      />
    </AspectRatio>
  )
}
