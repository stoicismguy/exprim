import { Lines } from "@/components/Lines";
import { money, date } from "@/lib/format";
export function OperationDetails({ row: r }) {
  return (
    <div className="@container rounded-xl border border-slate-200 bg-white text-left shadow-xs">
      {r.type ? (
        <div className="grid gap-6 p-5 @min-[900px]:grid-cols-[1.4fr_1fr_1fr] @min-[900px]:divide-x divide-slate-200 @min-[900px]:[&>section:not(:last-child)]:pr-6">
          <section>
            <h3 className="mb-3 font-semibold">Себестоимость FIFO</h3>
            {r.parts.map((p) => (
              <div
                key={p.id}
                className="mb-3 flex items-center justify-between gap-2"
              >
                <div>
                  <p className="font-medium">
                    Партия №{p.id}{" "}
                    <span className="font-normal text-slate-500">
                      от {date(p.date)}
                    </span>
                  </p>
                  <p className="mt-1 text-slate-500">
                    {p.qty} шт. × {money(p.price)}
                  </p>
                </div>
                <span>{money(p.qty * p.price)}</span>
              </div>
            ))}
            <div className="flex justify-between border-t border-slate-200 pt-2.5 font-semibold">
              <span>Списано {r.qty} шт.</span>
              <span>{money(r.cost)}</span>
            </div>
          </section>
          <Lines
            title="Расходы на продажу"
            items={[
              ["Комиссия", r.commission],
              ["Логистика", r.logistics],
              ["Реклама", r.ads],
            ]}
            label="Итого"
            total={r.fees}
          />
          <Lines
            title="Расчёт прибыли"
            items={[
              ["Выручка", r.revenue],
              ["Себестоимость", -r.cost],
              ["Расходы", -r.fees],
            ]}
            label="Прибыль"
            total={r.profit}
            highlight
          />
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3 p-5">
          <h3 className="font-semibold">Партия №{r.id}</h3>
          <span className="text-slate-500">
            {r.qty} шт. × {money(r.price)}
          </span>
          <span>
            Стоимость партии <b className="ml-3">{money(r.amount)}</b>
          </span>
        </div>
      )}
    </div>
  );
}
