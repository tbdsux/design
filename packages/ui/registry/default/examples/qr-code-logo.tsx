import { QRCode } from "@/registry/default/ui/qr-code"

export default function QRCodeLogo() {
  return (
    <figure className="flex flex-col items-center gap-3">
      <QRCode
        value="https://github.com/shadcn"
        size={176}
        logo="https://github.com/shadcn.png"
        aria-label="QR code for the shadcn GitHub profile"
      />
      <figcaption className="text-sm text-muted-foreground">
        github.com/shadcn
      </figcaption>
    </figure>
  )
}
