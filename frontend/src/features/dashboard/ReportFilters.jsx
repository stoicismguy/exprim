import { NativeSelect } from "@/components/ui/native-select";
import { NativeSelectOption } from "@/components/ui/native-select-option";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";
import { PeriodPresets } from "./PeriodPresets";
export function ReportFilters({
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
}) {
  return (
    <div className="flex flex-wrap justify-between items-center gap-3">
      <h1 className="font-semibold text-3xl tracking-tight">
        Финансовый обзор
      </h1>
      <PeriodPresets start={start} end={end} setStart={setStart} setEnd={setEnd}/>
      <div className="flex flex-wrap gap-2 items-center md:border-l md:border-slate-200 md:pl-4">
        <NativeSelect
          aria-label="Товар"
          data-active={Boolean(product)}
          value={product}
          onChange={(e) => setProduct(e.target.value)}
        >
          <NativeSelectOption value="">Все товары</NativeSelectOption>
          {catalog.map((n) => (
            <NativeSelectOption key={n}>{n}</NativeSelectOption>
          ))}
        </NativeSelect>
        <NativeSelect
          aria-label="Площадка продаж"
          data-active={Boolean(market)}
          value={market}
          onChange={(e) => setMarket(e.target.value)}
        >
          <NativeSelectOption value="">Все площадки</NativeSelectOption>
          <NativeSelectOption>Ozon</NativeSelectOption>
          <NativeSelectOption>WB</NativeSelectOption>
        </NativeSelect>
        <Input
          aria-label="Начало"
          type="date"
          data-active={Boolean(start)}
          value={start}
          onChange={(e) => setStart(e.target.value)}
        />
        —
        <Input
          aria-label="Конец"
          type="date"
          data-active={Boolean(end)}
          value={end}
          onChange={(e) => setEnd(e.target.value)}
        />
        <Button
          variant="outline"
          size="icon"
          title="Сбросить фильтры"
          aria-label="Сбросить фильтры"
          onClick={reset}
        >
          <RotateCcw size={17} />
        </Button>
      </div>
    </div>
  );
}
