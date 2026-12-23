import { TableCell } from "@/components/ui/table-cell";
import { TableRow } from "@/components/ui/table-row";
import { Panel } from "@/components/Panel";
import { SortableTable } from "@/components/SortableTable";
import { Expenses } from "@/components/Expenses";
import { useState } from "react";
import { money } from "@/lib/format";

const columns = [
  "Название",
  { label: "Выручка", field: "revenue" },
  { label: "Расходы", field: "fees" },
  { label: "Прибыль", field: "profit" },
  { label: "Маржа", field: "margin" },
];
export function Breakdown({ items, title }) {
  const [sort, setSort] = useState(null);
  const rows = Object.entries(items);
  if (sort) {
    const sign = sort.direction === "ascending" ? 1 : -1;
    rows.sort(([, a], [, b]) => sign * (a[sort.field] - b[sort.field]));
  }
  return (
    <Panel card title={title}>
      <SortableTable labels={columns} sort={sort} onSort={setSort}>
        {rows.map(([k, g]) => (
          <TableRow key={k}>
            <TableCell>{k}</TableCell>
            <TableCell>{money(g.revenue)}</TableCell>
            <Expenses fees={g.fees} revenue={g.revenue} />
            <TableCell
              className={g.profit < 0 ? "text-red-600" : "text-teal-700"}
            >
              {money(g.profit)}
            </TableCell>
            <TableCell>{g.margin}%</TableCell>
          </TableRow>
        ))}
      </SortableTable>
      {!Object.keys(items).length && <p className="p-5">Продаж нет</p>}
    </Panel>
  );
}
