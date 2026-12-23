import { TableCell } from "@/components/ui/table-cell";
import { money } from "@/lib/format";
export function Expenses({ fees, revenue }) {
  const share = revenue > 0 ? (fees / revenue) * 100 : null;
  const hue = share === null ? 0 : Math.max(0, 140 - share * 2.8);
  return (
    <TableCell>
      {money(fees)} <span className="text-slate-400">/</span>{" "}
      {share === null ? (
        "—"
      ) : (
        <span className="font-medium" style={{ color: `hsl(${hue} 80% 25%)` }}>
          {share.toLocaleString("ru-RU", { maximumFractionDigits: 2 })}%
        </span>
      )}
    </TableCell>
  );
}
