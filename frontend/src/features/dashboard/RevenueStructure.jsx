import { Panel } from "@/components/Panel";
import { money } from "@/lib/format";
export function RevenueStructure({ g }) {
  const bars = [
    ["Себестоимость", g.cost, "#33455e"],
    ["Комиссия", g.commission, "#f9a35a"],
    ["Логистика", g.logistics, "#ac98eb"],
    ["Реклама", g.ads, "#75b9ed"],
    ["Прибыль", g.profit, "#0d9488"],
  ];

  return (
    <Panel title="Структура выручки">
      <div>
        {g.profit < 0 ? (
          "Убыток " + money(-g.profit)
        ) : (
          <div className="flex rounded-full overflow-hidden h-3">
            {bars.map(([k, v, c]) => (
              <div
                key={k}
                style={{
                  width: (g.revenue ? (v / g.revenue) * 100 : 0) + "%",
                  background: c,
                }}
              />
            ))}
          </div>
        )}
        <div className="flex flex-wrap gap-4 justify-between mt-4">
          {bars.map(([k, v, c]) => (
            <span key={k}>
              <i
                className="inline-block size-2.5 rounded-full mr-2"
                style={{ background: c }}
              />
              {k} <b>{money(v)}</b>
            </span>
          ))}
        </div>
      </div>
    </Panel>
  );
}
