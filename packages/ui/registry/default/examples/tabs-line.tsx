import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/default/ui/tabs"

export default function TabsLine() {
  return (
    <Tabs defaultValue="overview" className="w-full max-w-sm">
      <TabsList variant="line">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="analytics">Analytics</TabsTrigger>
        <TabsTrigger value="reports">Reports</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="text-muted-foreground">
        A summary of this week&apos;s activity.
      </TabsContent>
      <TabsContent value="analytics" className="text-muted-foreground">
        Traffic and conversion over time.
      </TabsContent>
      <TabsContent value="reports" className="text-muted-foreground">
        Reports you saved or scheduled.
      </TabsContent>
    </Tabs>
  )
}
