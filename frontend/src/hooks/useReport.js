import { loadReport } from "@/api/report";
import { useEffect, useState } from "react";
export function useReport(dataset) {
  const [product, setProduct] = useState(""),
    [market, setMarket] = useState(""),
    [catalog, setCatalog] = useState([]),
    [start, setStart] = useState(""),
    [end, setEnd] = useState(""),
    [data, set] = useState(),
    [error, fail] = useState(""),
    [version, reload] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    set(null);
    fail("");
    loadReport({ dataset, product, market, start, end }, controller.signal)
      .then((report) => {
        if (controller.signal.aborted) return;
        set(report);
        setCatalog(Object.values(report.products));
      })
      .catch((error) => {
        if (!controller.signal.aborted) fail(error.message);
      });
    return () => controller.abort();
  }, [start, end, version, product, market, dataset]);
  const g = data?.groups.total.all || {};
  function reset() {
    setProduct("");
    setMarket("");
    setStart("");
    setEnd("");
  }
  return {
    data,
    error,
    g,
    refresh: () => reload((v) => v + 1),
    filters: {
      product,
      market,
      setProduct,
      setMarket,
      start,
      end,
      setStart,
      setEnd,
      catalog,
      reset,
    },
  };
}
