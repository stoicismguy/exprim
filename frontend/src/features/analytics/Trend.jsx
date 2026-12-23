import { NativeSelect } from "@/components/ui/native-select";
import { NativeSelectOption } from "@/components/ui/native-select-option";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChartTooltip } from "@/components/ui/chart-tooltip";
import { ChartContainer } from "@/components/ui/chart-container";
import { ChartTooltipContent } from "@/components/ui/chart-tooltip-content";
import { useState } from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { money, num, date } from "@/lib/format";
import { buckets } from "@/lib/series";
import { Bar, BarChart, XAxis, CartesianGrid } from "recharts";
const metrics = {
  revenue: "Выручка",
  profit: "Прибыль",
  fees: "Расходы",
  margin: "Маржа",
  qty: "Продано",
};
const config = Object.fromEntries(
  Object.entries(metrics).map(([key, label]) => [
    key,
    { label, color: "#0d9488" },
  ]),
);
const period = ({ start, end }) =>
  start === end ? date(start) : date(start) + " — " + date(end);
export function Trend({ rows, analytics: a, total }) {
  const [metric, set] = useState("revenue");
  const [step, group] = useState(a.days > 90 ? "month" : "day");
  if (!(a.days > 0) || a.days > 3660)
    return <p>Для графика выберите период от одного дня до десяти лет.</p>;
  const points = buckets(rows, a, step);
  const fmt = (v) =>
    v == null
      ? "—"
      : metric === "qty"
        ? num(v) + " шт."
        : metric === "margin"
          ? num(v) + "%"
          : money(v);
  const current = total[metric] ?? (metric === "margin" ? null : 0);
  const previous = a.previous?.[metric] ?? (metric === "margin" ? null : 0);
  const diff = current - previous;
  const Icon = diff > 0 ? TrendingUp : diff < 0 ? TrendingDown : Minus;
  const delta =
    metric === "margin"
      ? num(Math.abs(diff)) + " п. п."
      : previous > 0
        ? num((Math.abs(diff) * 100) / previous) + "%"
        : fmt(Math.abs(diff));
  return (
    <Card className="min-w-0 gap-0 p-5 shadow-none">
      <header className="flex items-center flex-wrap gap-3 justify-between mb-5">
        <div>
          <h2 className="font-semibold text-lg">Динамика</h2>
          <p className="text-sm text-slate-500">{period(a)}</p>
        </div>
        <div className="flex flex-wrap gap-1 items-center">
          {Object.entries(metrics).map(([key, label]) => (
            <Button
              key={key}
              aria-pressed={metric === key}
              variant={metric === key ? "default" : "ghost"}
              onClick={() => set(key)}
            >
              {label}
            </Button>
          ))}
          <NativeSelect
            aria-label="Группировка"
            value={step}
            onChange={(e) => group(e.target.value)}
          >
            <NativeSelectOption value="day">По дням</NativeSelectOption>
            <NativeSelectOption value="week">По неделям</NativeSelectOption>
            <NativeSelectOption value="month">По месяцам</NativeSelectOption>
          </NativeSelect>
        </div>
      </header>
      <ChartContainer
        className="aspect-auto h-52 sm:h-60 w-full overflow-hidden"
        config={config}
      >
        <BarChart
          accessibilityLayer
          data={points}
          margin={{ top: 6, left: 0, right: 0, bottom: 3 }}
        >
          <CartesianGrid vertical={false} stroke="#e2e8f0" />
          <XAxis
            dataKey="start"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            minTickGap={20}
            tick={{ fill: "#64748b" }}
            tickFormatter={(v) =>
              step === "month" ? date(v).slice(3) : date(v).slice(0, 5)
            }
          />
          <ChartTooltip
            cursor={false}
            filterNull={false}
            content={
              <ChartTooltipContent
                labelFormatter={(_, items) => period(items[0].payload)}
                formatter={(v) => (
                  <span>
                    {metrics[metric]} · <b>{fmt(v)}</b>
                  </span>
                )}
              />
            }
          />
          <Bar
            dataKey={metric}
            fill={`var(--color-${metric})`}
            radius={8}
            maxBarSize={100}
            isAnimationActive={false}
          />
        </BarChart>
      </ChartContainer>
      <footer className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1">
        <strong className="font-semibold">
          {metrics[metric]} за период · {fmt(current)}
        </strong>
        {a.previous && current != null && previous != null && (
          <span className="inline-flex items-center gap-2 text-slate-600">
            <Icon size={16} />
            {delta} к периоду {period(a.previous)}
          </span>
        )}
      </footer>
    </Card>
  );
}
