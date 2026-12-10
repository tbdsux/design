import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/default/ui/tabs"

export default function TabsDemo() {
  return (
    <Tabs defaultValue="account" className="w-full max-w-sm">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account" className="text-muted-foreground">
        Change your account details here.
      </TabsContent>
      <TabsContent value="password" className="text-muted-foreground">
        Change your password here.
      </TabsContent>
    </Tabs>
  )
}
