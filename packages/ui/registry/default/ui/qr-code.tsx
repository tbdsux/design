import * as React from "react"
import { cn } from "cn"
import { QRCodeSVG } from "qrcode.react"

// Colors come from CSS: the modules are `currentColor` and the background is the
// element's own, so `text-*` and `bg-*` classes set them. Keep the contrast high.
function QRCode({
  value,
  size = 160,
  level,
  logo,
  logoSize = Math.round(size * 0.22),
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof QRCodeSVG>,
  "imageSettings" | "fgColor" | "bgColor" | "value"
> & {
  value: string
  logo?: string
  logoSize?: number
}) {
  return (
    <QRCodeSVG
      data-slot="qr-code"
      value={value}
      size={size}
      // A logo covers modules, so only the highest error correction still scans.
      level={level ?? (logo ? "H" : "M")}
      marginSize={2}
      fgColor="currentColor"
      bgColor="transparent"
      imageSettings={
        logo
          ? { src: logo, width: logoSize, height: logoSize, excavate: true }
          : undefined
      }
      role="img"
      aria-label={`QR code for ${value}`}
      className={cn("shrink-0 rounded-lg bg-white text-black", className)}
      {...props}
    />
  )
}

export { QRCode }
