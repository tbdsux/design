import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/default/ui/tabs"

export default function TabsVertical() {
  return (
    <Tabs
      defaultValue="account"
      orientation="vertical"
      className="w-full max-w-md"
    >
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
      </TabsList>
      <TabsContent value="account" className="text-muted-foreground">
        Change your name and email.
      </TabsContent>
      <TabsContent value="password" className="text-muted-foreground">
        Change your password.
      </TabsContent>
      <TabsContent value="notifications" className="text-muted-foreground">
        Choose what we email you about.
      </TabsContent>
    </Tabs>
  )
}
