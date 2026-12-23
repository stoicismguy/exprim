import { createEntry } from "@/api/report";
import { Dialog } from "@/components/ui/dialog";
import { DialogHeader } from "@/components/ui/dialog-header";
import { DialogTitle } from "@/components/ui/dialog-title";
import { DialogContent } from "@/components/ui/dialog-content";
import { NativeSelect } from "@/components/ui/native-select";
import { NativeSelectOption } from "@/components/ui/native-select-option";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useState } from "react";
export function Entry({ dataset, products, close, saved }) {
  const [sale, set] = useState(true),
    [error, fail] = useState(""),
    [busy, lock] = useState(false);
  async function submit(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    lock(true);
    fail("");
    try {
      await createEntry(form, dataset);
      saved(form.get("day"));
    } catch (error) {
      fail(error.message);
    } finally {
      lock(false);
    }
  }
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) close();
      }}
    >
      <DialogContent
        className="max-h-[90vh] overflow-y-auto sm:max-w-md"
        aria-describedby={undefined}
      >
        <DialogHeader>
          <DialogTitle>Новая операция</DialogTitle>
        </DialogHeader>
        <form onSubmit={submit} className="grid gap-4">
          <NativeSelect
            aria-label="Операция"
            onChange={(e) => set(e.target.value === "Продажа")}
          >
            <NativeSelectOption>Продажа</NativeSelectOption>
            <NativeSelectOption>Поступление</NativeSelectOption>
          </NativeSelect>
          <Label className="grid gap-2">
            Дата
            <Input
              required
              type="date"
              name="day"
              defaultValue={new Date().toLocaleDateString("sv-SE")}
            />
          </Label>
          <Label className="grid gap-2">
            Товар
            <NativeSelect name="product">
              {Object.entries(products).map(([id, name]) => (
                <NativeSelectOption key={id} value={id}>
                  {name}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </Label>
          {sale && (
            <Label className="grid gap-2">
              Площадка
              <NativeSelect name="market">
                <NativeSelectOption>Ozon</NativeSelectOption>
                <NativeSelectOption>WB</NativeSelectOption>
              </NativeSelect>
            </Label>
          )}
          <div className="grid grid-cols-2 gap-3">
            <Label className="grid gap-2">
              Количество
              <Input
                required
                name="qty"
                type="number"
                min="1"
                max="100000"
                defaultValue="1"
              />
            </Label>
            <Label className="grid gap-2">
              Цена за шт., ₽
              <Input
                required
                type="number"
                name="price"
                step=".01"
                min=".01"
                max="1000000"
              />
            </Label>
          </div>
          {sale && (
            <div className="grid grid-cols-3 gap-2">
              {["Комиссия", "Логистика", "Реклама"].map((l, i) => (
                <Label className="grid gap-2" key={l}>
                  {l}, ₽
                  <Input
                    type="number"
                    name={["commission", "logistics", "ads"][i]}
                    min="0"
                    step=".01"
                    defaultValue="0"
                  />
                </Label>
              ))}
            </div>
          )}
          <p className="text-red-700">{error}</p>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={close}>
              Отмена
            </Button>
            <Button disabled={busy}>Сохранить</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
