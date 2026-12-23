import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { Tabs } from "@/components/ui/tabs";
import { TabsList } from "@/components/ui/tabs-list";
import { TabsTrigger } from "@/components/ui/tabs-trigger";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { DialogContent } from "@/components/ui/dialog-content";
import { DialogTitle } from "@/components/ui/dialog-title";
import { resetTask } from "@/api/report";
export function DatasetPicker({ dataset, onDataset }) {
  const [open, toggle] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, fail] = useState(false);
  async function restore() {
    setBusy(true);
    try {
      await resetTask();
      onDataset("task");
    } catch {
      fail(true);
      setBusy(false);
    }
  }
  return (
    <div className="flex items-center gap-1 order-last w-full md:order-none md:w-auto md:ml-4">
      <Tabs value={dataset} onValueChange={onDataset}>
        <TabsList aria-label="Набор данных" className="rounded-full">
          <TabsTrigger className="rounded-full px-3" value="task">
            Данные из ТЗ
          </TabsTrigger>
          <TabsTrigger className="rounded-full px-3" value="demo">
            Демо · 500+
          </TabsTrigger>
        </TabsList>
      </Tabs>
      {dataset === "task" && (
        <>
          <Button
            variant="ghost"
            size="icon"
            title="Восстановить данные из ТЗ"
            aria-label="Восстановить данные из ТЗ"
            onClick={() => toggle(true)}
          >
            <RotateCcw />
          </Button>
          <Dialog
            open={open}
            onOpenChange={(v) => {
              if (!busy) toggle(v);
            }}
          >
            <DialogContent aria-describedby="reset-note">
              <DialogTitle>Восстановить шесть операций из ТЗ?</DialogTitle>
              <p id="reset-note">
                Все добавленные в этот набор операции будут удалены. Демо
                останется без изменений.
              </p>
              {error && (
                <p role="alert">
                  Не удалось восстановить данные. Проверьте соединение.
                </p>
              )}
              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  disabled={busy}
                  onClick={() => toggle(false)}
                >
                  Отмена
                </Button>
                <Button disabled={busy} onClick={restore}>
                  Восстановить
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </>
      )}
    </div>
  );
}
