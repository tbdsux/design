import { DirectionProvider } from "@/registry/default/ui/direction"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/default/ui/tabs"

export default function DirectionDemo() {
  return (
    <DirectionProvider direction="rtl">
      <div dir="rtl" lang="ar" className="w-full max-w-sm">
        <Tabs defaultValue="account">
          <TabsList>
            <TabsTrigger value="account">الحساب</TabsTrigger>
            <TabsTrigger value="password">كلمة المرور</TabsTrigger>
            <TabsTrigger value="notifications">الإشعارات</TabsTrigger>
          </TabsList>
          <TabsContent value="account" className="text-muted-foreground">
            غيّر تفاصيل حسابك هنا.
          </TabsContent>
          <TabsContent value="password" className="text-muted-foreground">
            غيّر كلمة المرور هنا.
          </TabsContent>
          <TabsContent value="notifications" className="text-muted-foreground">
            اختر الإشعارات التي تصلك.
          </TabsContent>
        </Tabs>
      </div>
    </DirectionProvider>
  )
}
