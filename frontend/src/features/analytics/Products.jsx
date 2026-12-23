import { TableCell } from "@/components/ui/table-cell";
import { TableRow } from "@/components/ui/table-row";
import { Panel } from "@/components/Panel";
import { SortableTable } from "@/components/SortableTable";
import { useState } from "react";
import { money, num } from "@/lib/format";
const columns = [
  "Товар",
  { field: "qty", label: "Продано" },
  { field: "unit", label: "Прибыль / шт." },
  { field: "left", label: "Остаток" },
  { field: "daily", label: "Продаж в день" },
  { field: "coverage", label: "Запас в днях" },
];
export function Products({ items }) {
  const [sort, set] = useState(null);
  const rows = Object.entries(items || {});
  if (sort)
    rows.sort(([, a], [, b]) => {
      const x = a[sort.field],
        y = b[sort.field];
      return x == null || y == null
        ? Number(x == null) - Number(y == null)
        : (x - y) * (sort.direction === "ascending" ? 1 : -1);
    });
  return (
    <Panel card title="Экономика товара и запасы">
      <SortableTable labels={columns} sort={sort} onSort={set}>
        {rows.map(([name, r]) => (
          <TableRow key={name}>
            <TableCell>{name}</TableCell>
            <TableCell>{r.qty}</TableCell>
            <TableCell
              className={r.unit < 0 ? "text-red-700" : "text-teal-700"}
            >
              {r.unit == null ? "—" : money(r.unit)}
            </TableCell>
            <TableCell>{r.left} шт.</TableCell>
            <TableCell>{num(r.daily)}</TableCell>
            <TableCell>{r.coverage == null ? "—" : num(r.coverage)}</TableCell>
          </TableRow>
        ))}
      </SortableTable>
      <p className="text-xs text-slate-500 px-5 py-3">
        Продажи в день и запас рассчитаны по всем площадкам за выбранный период.
        Без продаж срок не определён.
      </p>
    </Panel>
  );
}
