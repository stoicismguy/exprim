import { TabsContent } from "@/components/ui/tabs-content";
import { Tabs } from "@/components/ui/tabs";
import { TabsList } from "@/components/ui/tabs-list";
import { TabsTrigger } from "@/components/ui/tabs-trigger";
import { Journal } from "@/features/journal/Journal";
export function JournalTabs({ tab, select, data }) {
  const tabs = ["Все операции", "Продажи", "Поступления", "Остатки"];

  return (
    <Tabs
      id="journal"
      value={String(tab)}
      onValueChange={(v) => select(Number(v))}
      className="min-w-0 gap-6"
    >
      <TabsList className="flex flex-wrap h-auto bg-transparent gap-1 justify-start w-full">
        {tabs.map((x, i) => (
          <TabsTrigger
            key={x}
            value={String(i)}
            className="flex-none rounded-full py-2 px-4 data-[state=active]:bg-primary data-[state=active]:text-white"
          >
            {x}
          </TabsTrigger>
        ))}
      </TabsList>
      <TabsContent value={String(tab)} className="min-w-0">
        <Journal
          key={tab}
          stock={tab === 3}
          rows={
            tab === 3
              ? data.stock
              : data.rows.filter((r) => !tab || r.type === 2 - tab)
          }
        />
      </TabsContent>
    </Tabs>
  );
}
