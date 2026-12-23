import { cn } from "@/lib/utils";
import { Tabs as TabsPrimitive } from "radix-ui";
export function TabsContent({ className, ...props }) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 outline-none", className)}
      {...props}
    />
  );
}
