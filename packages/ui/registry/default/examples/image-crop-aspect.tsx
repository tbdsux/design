import { ImageCrop } from "@/registry/default/ui/image-crop"

export default function ImageCropAspect() {
  return (
    <ImageCrop
      src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
      alt="Mountains above the clouds"
      aspect={1}
      className="max-h-72"
    />
  )
}
