import { Button } from "@/components/ui/button";
import { Pagination } from "@/components/ui/pagination";
import { ChevronLeft, ChevronRight } from "lucide-react";
export function PageControls({ pageSize, page, total, setPage }) {
  const count = Math.ceil(total / pageSize);
  if (count < 2) return null;
  return (
    <Pagination
      aria-label="Страницы журнала"
      className="flex items-center justify-center gap-2 pt-5"
    >
      <Button
        size="icon"
        variant="outline"
        aria-label="Назад"
        disabled={!page}
        onClick={() => setPage(page - 1)}
      >
        <ChevronLeft size={17} />
      </Button>
      <span aria-live="polite" className="text-sm text-slate-600 px-2">
        {page * pageSize + 1}–{Math.min(total, (page + 1) * pageSize)} из{" "}
        {total}
      </span>
      <Button
        size="icon"
        variant="outline"
        aria-label="Далее"
        disabled={page + 1 >= count}
        onClick={() => setPage(page + 1)}
      >
        <ChevronRight size={17} />
      </Button>
    </Pagination>
  );
}
