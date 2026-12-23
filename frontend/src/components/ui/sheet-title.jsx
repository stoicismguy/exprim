import { Dialog as SheetPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";
export function SheetTitle({ className, ...props }) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn("font-semibold text-foreground", className)}
      {...props}
    />
  );
}
