export const money = (x) =>
  ((x || 0) / 100).toLocaleString("ru-RU", { maximumFractionDigits: 2 }) + " ₽";
export const date = (x) => x.split("-").reverse().join(".");

export const num = (x) =>
  x.toLocaleString("ru-RU", { maximumFractionDigits: 2 });
