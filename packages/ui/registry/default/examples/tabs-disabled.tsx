import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/default/ui/tabs"

export default function TabsDisabled() {
  return (
    <Tabs defaultValue="home" className="w-full max-w-sm">
      <TabsList>
        <TabsTrigger value="home">Home</TabsTrigger>
        <TabsTrigger value="billing" disabled>
          Billing
        </TabsTrigger>
        <TabsTrigger value="team">Team</TabsTrigger>
      </TabsList>
      <TabsContent value="home" className="text-muted-foreground">
        Your recent projects.
      </TabsContent>
      <TabsContent value="billing" className="text-muted-foreground">
        Billing is only open to admins.
      </TabsContent>
      <TabsContent value="team" className="text-muted-foreground">
        People in your workspace.
      </TabsContent>
    </Tabs>
  )
}
