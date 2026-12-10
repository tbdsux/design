import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarLabel,
  MenubarMenu,
  MenubarTrigger,
} from "@/registry/default/ui/menubar"

export default function MenubarCheckbox() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent className="w-56">
          <MenubarCheckboxItem defaultChecked>Show toolbar</MenubarCheckboxItem>
          <MenubarCheckboxItem>Show status bar</MenubarCheckboxItem>
          <MenubarCheckboxItem disabled>Show minimap</MenubarCheckboxItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Format</MenubarTrigger>
        <MenubarContent className="w-48">
          <MenubarGroup>
            <MenubarLabel inset>Text</MenubarLabel>
            <MenubarCheckboxItem defaultChecked>Bold</MenubarCheckboxItem>
            <MenubarCheckboxItem>Italic</MenubarCheckboxItem>
            <MenubarCheckboxItem>Underline</MenubarCheckboxItem>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}
