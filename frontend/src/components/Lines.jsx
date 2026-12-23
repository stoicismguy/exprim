import { money } from "@/lib/format";
export function Lines({ title, items, total, label, highlight = false }) {
  return (
    <section>
      <h3 className="mb-3 font-semibold">{title}</h3>
      <dl className="space-y-2">
        {items.map(([name, value]) => (
          <div key={name} className="flex justify-between gap-3">
            <dt className="text-slate-500">{name}</dt>
            <dd className="whitespace-nowrap">{money(value)}</dd>
          </div>
        ))}
        <div
          className={`flex justify-between gap-3 border-t border-slate-200 pt-2.5 font-semibold ${highlight ? (total < 0 ? "text-red-700" : "text-teal-700") : ""}`}
        >
          <dt>{label}</dt>
          <dd>{money(total)}</dd>
        </div>
      </dl>
    </section>
  );
}
