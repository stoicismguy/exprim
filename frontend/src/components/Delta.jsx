import { money, num } from "@/lib/format";
export function Delta({ previous, index, value }) {
  if (!previous) return null;
  const old = previous[["profit", "revenue", "fees", "value"][index]] || 0;
  const diff = (value || 0) - old;
  return (
    <span
      className="block text-xs mt-2 font-medium"
      title={"Было " + money(old)}
    >
      {diff > 0 ? "↑ " : diff < 0 ? "↓ " : ""}
      {old > 0
        ? num((Math.abs(diff) * 100) / old) + "%"
        : money(Math.abs(diff))}{" "}
      · было {money(old)}
    </span>
  );
}
