import { useState } from "react";
import { MetricSheet } from "./MetricSheet";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Delta } from "@/components/Delta";
import { ArrowUpRight } from "lucide-react";
import { money, date } from "@/lib/format";
export function Overview({ data, market }) {
  const [metric, setMetric] = useState(null);
  const g = data.groups.total.all;
  return (
    <>
      <div className="text-sm text-slate-500 -my-2">
        {data.analytics.previous
          ? "Сравнение с периодом " +
            date(data.analytics.previous.start) +
            " — " +
            date(data.analytics.previous.end)
          : "Недостаточно истории для сравнения с предыдущим периодом"}
      </div>
      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        {[
          [
            "Прибыль",
            g.profit,
            "Маржа " + (g.margin == null ? "—" : g.margin + "%"),
          ],
          ["Выручка", g.revenue, (g.qty || 0) + " шт. продано"],
          ["Расходы", g.fees, "Без себестоимости"],
          [
            market ? "Общий склад" : "В остатках",
            data.value,
            data.stock.reduce((s, l) => s + l.left, 0) +
              " шт. на конец периода",
          ],
        ].map(([label, v, h], i) => (
          <Button
            variant="ghost"
            aria-haspopup="dialog"
            className="h-auto items-stretch min-w-0 p-0! whitespace-normal text-left font-normal"
            onClick={() => setMetric(i)}
            key={label}
          >
            <Card
              className={
                "block w-full h-full shadow-none gap-0 p-4 sm:p-5 border border-slate-200 hover:shadow-md " +
                (i ? "bg-white" : "bg-teal-800 text-white")
              }
            >
              <ArrowUpRight className="float-right opacity-60" size={18} />
              {label}
              <div className="text-2xl sm:text-3xl font-semibold my-3 break-words">
                {money(v)}
              </div>
              <span className="opacity-75">{h}</span>
              <Delta previous={data.analytics.previous} index={i} value={v} />
            </Card>
          </Button>
        ))}
      </div>
      {metric !== null && (
        <MetricSheet index={metric} data={data} close={() => setMetric(null)} />
      )}{" "}
    </>
  );
}
