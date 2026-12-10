import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  Dropzone,
  DropzoneDescription,
  DropzoneIcon,
  DropzoneTitle,
} from "@/registry/default/ui/dropzone"

export default function DropzoneDemo() {
  return (
    <Dropzone multiple className="max-w-sm">
      <DropzoneIcon>
        <IconPlaceholder
          lucide="UploadIcon"
          tabler="IconUpload"
          hugeicons="Upload01Icon"
          phosphor="UploadSimpleIcon"
          remixicon="RiUploadLine"
          aria-hidden="true"
        />
      </DropzoneIcon>
      <DropzoneTitle>Drop files here or click to browse</DropzoneTitle>
      <DropzoneDescription>Up to 10 files at a time</DropzoneDescription>
    </Dropzone>
  )
}
