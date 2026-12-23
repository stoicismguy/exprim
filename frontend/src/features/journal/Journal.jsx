import { TableCell } from "@/components/ui/table-cell";
import { TableRow } from "@/components/ui/table-row";
import { Panel } from "@/components/Panel";
import { SortableTable } from "@/components/SortableTable";
import { PageControls } from "@/components/PageControls";
import { OperationRow } from "@/features/journal/OperationRow";
import { useState } from "react";
import { money, date } from "@/lib/format";

const journalColumns = [
  { label: "Дата", field: "date" },
  { label: "Операция", field: "operation" },
  { label: "Товар", field: "name" },
  { label: "Площадка", field: "market" },
  { label: "Кол-во", field: "qty" },
  { label: "Цена за шт.", field: "price" },
  { label: "Сумма", field: "amount" },
  { label: "Прибыль", field: "profit" },
];
const stockColumns = [
  { label: "Поступление", field: "date" },
  journalColumns[2],
  { label: "Остаток", field: "left" },
  { label: "Закупка за шт.", field: "price" },
  { label: "Стоимость", field: "value" },
];
const pageSize = 20;
export function Journal({ rows: all, stock }) {
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState({
    field: "date",
    direction: "descending",
  });
  const sign = sort.direction === "descending" ? -1 : 1;
  const rows = all
    .map((r) => ({
      ...r,
      operation: (r.type ? "Продажа" : "Приход") + " №" + r.id,
      amount: r.qty * r.price,
    }))
    .sort((a, b) => {
      const x = a[sort.field],
        y = b[sort.field];
      if (x == null || y == null) return Number(x == null) - Number(y == null);
      return (
        sign *
        (typeof x === "string"
          ? x.localeCompare(y, "ru", { numeric: true })
          : x - y)
      );
    })
    .slice(page * pageSize, (page + 1) * pageSize);
  return (
    <Panel title={stock ? "Партии на конец периода" : "Журнал операций"}>
      <SortableTable
        labels={stock ? stockColumns : journalColumns}
        sort={sort}
        onSort={(next) => {
          setPage(0);
          setSort(next);
        }}
      >
        {rows.map((r) =>
          stock ? (
            <TableRow key={r.id}>
              <TableCell>
                №{r.id} · {date(r.date)}
              </TableCell>
              <TableCell>{r.name}</TableCell>
              <TableCell>{r.left} шт.</TableCell>
              <TableCell>{money(r.price)}</TableCell>
              <TableCell>{money(r.value)}</TableCell>
            </TableRow>
          ) : (
            <OperationRow
              columnCount={journalColumns.length}
              key={r.type + "-" + r.id}
              r={r}
            />
          ),
        )}
      </SortableTable>
      {!rows.length && <p className="py-5">Нет данных</p>}
      <PageControls
        pageSize={pageSize}
        page={page}
        total={all.length}
        setPage={setPage}
      />
    </Panel>
  );
}
