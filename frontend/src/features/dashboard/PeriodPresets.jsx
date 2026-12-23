import { Button } from "@/components/ui/button";

function period(days) {
  const today = new Date();
  const from = new Date(today);
  from.setDate(from.getDate() - days);
  return [from.toLocaleDateString("sv-SE"), today.toLocaleDateString("sv-SE")];
}

export function PeriodPresets({ start, end, setStart, setEnd }) {
  return (
    <div
      role="group"
      aria-label="Быстрый выбор периода"
      className="flex gap-1 rounded-full bg-slate-200/70 p-1 md:ml-auto"
    >
      {[7, 30].map((days) => {
        const [from, today] = period(days);
        const active = start === from && end === today;
        return (
          <Button
            key={days}
            size="sm"
            className="rounded-full"
            variant={active ? "default" : "ghost"}
            aria-pressed={active}
            onClick={() => {
              const [first, last] = period(days);
              setStart(first);
              setEnd(last);
            }}
          >
            {days} дней
          </Button>
        );
      })}
    </div>
  );
}
