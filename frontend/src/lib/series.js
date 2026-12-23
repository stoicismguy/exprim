const day = 86400000;
export const iso = (t) => new Date(t).toISOString().slice(0, 10);
export function buckets(rows, a, step) {
  const points = new Map();
  const key = (t) =>
    step === "month"
      ? iso(t).slice(0, 7)
      : step === "week"
        ? iso(t - ((new Date(t).getUTCDay() + 6) % 7) * day)
        : iso(t);
  for (let t = Date.parse(a.start); t <= Date.parse(a.end); t += day) {
    const k = key(t);
    if (!points.has(k))
      points.set(k, { start: iso(t), qty: 0, revenue: 0, profit: 0, fees: 0 });
    points.get(k).end = iso(t);
  }
  for (const r of rows)
    if (r.type) {
      const p = points.get(key(Date.parse(r.date)));
      for (const f of ["qty", "revenue", "profit", "fees"]) p[f] += r[f];
    }
  return [...points.values()].map((p) => ({
    ...p,
    margin: p.revenue ? (100 * p.profit) / p.revenue : null,
  }));
}
