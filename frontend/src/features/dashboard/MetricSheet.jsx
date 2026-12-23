import { Sheet } from "@/components/ui/sheet";
import { SheetContent } from "@/components/ui/sheet-content";
import { SheetHeader } from "@/components/ui/sheet-header";
import { SheetTitle } from "@/components/ui/sheet-title";
import { SheetDescription } from "@/components/ui/sheet-description";
import { Table } from "@/components/ui/table";
import { TableBody } from "@/components/ui/table-body";
import { TableHead } from "@/components/ui/table-head";
import { TableHeader } from "@/components/ui/table-header";
import { TableRow } from "@/components/ui/table-row";
import { TableCell } from "@/components/ui/table-cell";
import { date, money } from "@/lib/format";

const metrics = [
  {
    title: "Прибыль",
    hint: "Выручка за вычетом себестоимости FIFO и расходов",
    columns: ["Выручка", "FIFO", "Расходы", "Прибыль"],
    values: (r) => [r.revenue, r.cost, r.fees, r.profit],
  },
  {
    title: "Выручка",
    hint: "Количество проданных единиц × цена продажи",
    columns: ["Кол-во", "Цена за шт.", "Выручка"],
    values: (r) => [r.qty, r.price, r.revenue],
    units: true,
  },
  {
    title: "Расходы",
    hint: "Комиссия, логистика и реклама по каждой продаже",
    columns: ["Комиссия", "Логистика", "Реклама", "Расходы"],
    values: (r) => [r.commission, r.logistics, r.ads, r.fees],
  },
  {
    title: "Остатки",
    hint: "Непроданные единицы по закупочным ценам на конец периода · общий склад",
    columns: ["Остаток", "Цена за шт.", "Стоимость"],
    values: (r) => [r.left, r.price, r.value],
    units: true,
    stock: true,
  },
];
export function MetricSheet({ index, data, close }) {
  const metric = metrics[index];
  const rows = metric.stock ? data.stock : data.rows.filter((r) => r.type);
  const totals = metric.columns.map((_, i) =>
    rows.reduce((s, r) => s + metric.values(r)[i], 0),
  );
  const format = (v, i) => (metric.units && i === 0 ? v + " шт." : money(v));
  return (
    <Sheet
      open
      onOpenChange={(open) => {
        if (!open) close();
      }}
    >
      <SheetContent className="w-full sm:max-w-3xl gap-0">
        <SheetHeader className="px-6 py-6 border-b">
          <SheetTitle className="text-xl">{metric.title}</SheetTitle>
          <SheetDescription>{metric.hint}</SheetDescription>
          <div className="mt-3 text-3xl font-semibold text-teal-700">
            {money(totals.at(-1))}
          </div>
        </SheetHeader>
        <div className="overflow-y-auto px-6 py-3">
          {!rows.length ? (
            <p>Нет операций за выбранный период</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{metric.stock ? "Партия" : "Продажа"}</TableHead>
                  <TableHead>Товар</TableHead>
                  {metric.columns.map((c) => (
                    <TableHead key={c}>{c}</TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell>
                      №{r.id}
                      <div className="text-xs text-slate-500">
                        {date(r.date)}
                      </div>
                    </TableCell>
                    <TableCell>
                      {r.name}
                      <div className="text-xs text-slate-500">{r.market}</div>
                    </TableCell>
                    {metric.values(r).map((v, i) => (
                      <TableCell
                        key={i}
                        className={v < 0 ? "text-red-700" : "last:font-medium"}
                      >
                        {format(v, i)}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
                <TableRow className="font-semibold">
                  <TableCell colSpan={2}>Итого</TableCell>
                  {totals.map((v, i) => (
                    <TableCell key={i}>
                      {metric.units && i === 1 ? "—" : format(v, i)}
                    </TableCell>
                  ))}
                </TableRow>
              </TableBody>
            </Table>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
