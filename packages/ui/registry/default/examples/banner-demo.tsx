import { IconPlaceholder } from "@/components/icon-placeholder"
import { Banner, BannerClose } from "@/registry/default/ui/banner"

export default function BannerDemo() {
  return (
    <Banner className="rounded-lg">
      <IconPlaceholder
        lucide="SparklesIcon"
        tabler="IconSparkles"
        hugeicons="SparklesIcon"
        phosphor="SparkleIcon"
        remixicon="RiSparklingLine"
        aria-hidden="true"
      />
      <p>
        Version 2.0 is out, with dark mode and a new editor.{" "}
        <a href="#">Read the changelog</a>
      </p>
      <BannerClose />
    </Banner>
  )
}
