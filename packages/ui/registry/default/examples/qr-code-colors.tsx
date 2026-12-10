import { QRCode } from "@/registry/default/ui/qr-code"

export default function QRCodeColors() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <QRCode
        value="https://example.com/menu"
        size={128}
        className="bg-amber-50 text-amber-950"
      />
      <QRCode
        value="https://example.com/menu"
        size={128}
        className="bg-emerald-50 text-emerald-950"
      />
      <QRCode
        value="https://example.com/menu"
        size={128}
        className="rounded-none bg-sky-100 text-sky-900"
      />
    </div>
  )
}
