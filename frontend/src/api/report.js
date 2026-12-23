export async function loadReport(filters, signal) {
  const params = new URLSearchParams(
    Object.entries(filters).filter(([, v]) => v),
  );
  const res = await fetch("/api/report?" + params, { signal });
  if (!res.ok)
    throw Error(
      res.status === 422 ? "Проверьте даты периода" : "Ошибка загрузки отчёта",
    );
  return { ...(await res.json()), exportUrl: "/api/report.xlsx?" + params };
}
export async function createEntry(form, dataset) {
  const data = Object.fromEntries(form);
  for (const key of ["price", "commission", "logistics", "ads"])
    data[key] = Math.round(Number(data[key] || 0) * 100);
  const res = await fetch("/api/entries?dataset=" + dataset, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).catch(() => {
    throw Error("Нет связи. Проверьте журнал перед повторной отправкой.");
  });
  if (!res.ok) {
    const { detail } = await res.json();
    throw Error(
      typeof detail === "string" ? detail : "Проверьте значения полей",
    );
  }
}

export async function resetTask() {
  const response = await fetch("/api/task/reset", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ confirm: "reset-task" }),
  });
  if (!response.ok) throw Error("Не удалось восстановить данные");
}
