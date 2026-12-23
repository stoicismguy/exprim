import { Button } from "@/components/ui/button";
import { TableCell } from "@/components/ui/table-cell";
import { TableRow } from "@/components/ui/table-row";
import { OperationDetails } from "@/features/journal/OperationDetails";
import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { money, date } from "@/lib/format";

export function OperationRow({ r, columnCount }) {
  const [open, toggle] = useState(false);
  return (
    <>
      <TableRow
        className="cursor-pointer hover:bg-white"
        onClick={() => toggle(!open)}
      >
        <TableCell>
          <Button
            variant="ghost"
            className="p-0! h-auto font-normal"
            type="button"

            aria-expanded={open}
            aria-label={r.operation + " от " + date(r.date)}
          >
            <ChevronRight
              size={15}
              className={open ? "rotate-90 text-teal-700" : ""}
            />
            {date(r.date)}
          </Button>
        </TableCell>
        <TableCell>{r.operation}</TableCell>
        <TableCell>{r.name}</TableCell>
        <TableCell>{r.market || "—"}</TableCell>
        <TableCell>{r.qty}</TableCell>
        <TableCell>{money(r.price)}</TableCell>
        <TableCell className="font-medium">{money(r.amount)}</TableCell>
        <TableCell className={r.profit < 0 ? "text-red-600" : "font-medium"}>
          {r.type ? money(r.profit) : "—"}
        </TableCell>
      </TableRow>
      {open && (
        <TableRow>
          <TableCell colSpan={columnCount} className="whitespace-normal">
            <OperationDetails row={r} />
          </TableCell>
        </TableRow>
      )}
    </>
  );
}
