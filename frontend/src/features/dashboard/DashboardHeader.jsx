import { DatasetPicker } from "./DatasetPicker";
import { Button } from "@/components/ui/button";
import { Download, Layers, Plus } from "lucide-react";
export function DashboardHeader({ dataset, onDataset, data, show }) {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="wrap flex flex-wrap items-center gap-2 sm:gap-3 py-4">
        <Layers className="text-teal-700" />
        <strong className="text-xl tracking-widest">EXPIM</strong>
        <DatasetPicker dataset={dataset} onDataset={onDataset} />
        <div className="ml-auto flex items-center gap-2">
          {data && (
            <Button variant="outline" asChild>
              <a
                href={data.exportUrl}
                download
                aria-label="Экспорт в Excel"
                title="Скачать отчёт Excel с текущими фильтрами"
              >
                <Download size={17} />
                <span className="hidden sm:inline">Экспорт</span>
              </a>
            </Button>
          )}
          <Button disabled={!data} onClick={() => show(true)}>
            <Plus size={18} />
            Операция
          </Button>
        </div>
      </div>
    </header>
  );
}
