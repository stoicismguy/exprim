import { Button } from "@/components/ui/button";
import { TableHeader } from "@/components/ui/table-header";
import { Table } from "@/components/ui/table";
import { TableBody } from "@/components/ui/table-body";
import { TableHead } from "@/components/ui/table-head";
import { TableRow } from "@/components/ui/table-row";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
export function SortableTable({ labels, children, sort, onSort }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          {labels.map((column) => {
            const { label, field } =
              typeof column === "string" ? { label: column } : column;
            const direction =
              field && sort?.field === field ? sort.direction : undefined;
            const Icon =
              direction === "ascending"
                ? ArrowUp
                : direction === "descending"
                  ? ArrowDown
                  : ArrowUpDown;
            return (
              <TableHead key={label} scope="col" aria-sort={direction}>
                {field ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    type="button"
                    className={`h-auto px-0! gap-1 text-xs hover:text-teal-700 ${direction ? "text-teal-700" : ""}`}
                    onClick={() =>
                      onSort({
                        field,
                        direction:
                          direction === "descending"
                            ? "ascending"
                            : "descending",
                      })
                    }
                  >
                    {label}
                    <Icon size={13} aria-hidden="true" />
                  </Button>
                ) : (
                  label
                )}
              </TableHead>
            );
          })}
        </TableRow>
      </TableHeader>
      <TableBody>{children}</TableBody>
    </Table>
  );
}
