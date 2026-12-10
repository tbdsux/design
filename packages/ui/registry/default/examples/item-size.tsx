import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/registry/default/ui/item"

export default function ItemSizeDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Item variant="outline">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconInbox"
            hugeicons="InboxIcon"
            phosphor="TrayIcon"
            remixicon="RiInboxLine"
            aria-hidden="true"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Default Size</ItemTitle>
          <ItemDescription>
            The standard size for most use cases.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline" size="sm">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconInbox"
            hugeicons="InboxIcon"
            phosphor="TrayIcon"
            remixicon="RiInboxLine"
            aria-hidden="true"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Small Size</ItemTitle>
          <ItemDescription>A compact size for dense layouts.</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline" size="xs">
        <ItemMedia variant="icon">
          <IconPlaceholder
            lucide="InboxIcon"
            tabler="IconInbox"
            hugeicons="InboxIcon"
            phosphor="TrayIcon"
            remixicon="RiInboxLine"
            aria-hidden="true"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Extra Small Size</ItemTitle>
          <ItemDescription>The most compact size available.</ItemDescription>
        </ItemContent>
      </Item>
    </div>
  )
}
