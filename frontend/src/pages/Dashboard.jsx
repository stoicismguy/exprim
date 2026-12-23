import { Trend } from "@/features/analytics/Trend";
import { Products } from "@/features/analytics/Products";
import { Breakdown } from "@/components/Breakdown";
import { Entry } from "@/features/journal/Entry";
import { DashboardHeader } from "@/features/dashboard/DashboardHeader";
import { ReportFilters } from "@/features/dashboard/ReportFilters";
import { Overview } from "@/features/dashboard/Overview";
import { RevenueStructure } from "@/features/dashboard/RevenueStructure";
import { JournalTabs } from "@/features/journal/JournalTabs";
import { useState } from "react";
import { useReport } from "@/hooks/useReport";
export function Dashboard({ dataset, onDataset }) {
  const { data, error, g, refresh, filters } = useReport(dataset);
  const { market, product, start, end, reset } = filters;
  const [modal, show] = useState(false);
  const [tab, select] = useState(0);
  return (
    <>
      <DashboardHeader
        dataset={dataset}
        onDataset={onDataset}
        data={data}
        show={show}
      />
      <main className="wrap grid gap-6 py-8">
        <ReportFilters {...filters} />
        {!data ? (
          error || "Загрузка…"
        ) : (
          <>
            {" "}
            <Overview data={data} market={market} />
            <Trend total={g} rows={data.rows} analytics={data.analytics} />
            <RevenueStructure g={g} />
            <div className="grid xl:grid-cols-2 gap-4">
              <Breakdown title="По товарам" items={data.groups.name} />
              <Breakdown title="По площадкам" items={data.groups.market} />
            </div>
            <Products items={data.analytics.products} />
            <JournalTabs data={data} tab={tab} select={select} />
            {modal && (
              <Entry
                dataset={dataset}
                products={data.products}
                close={() => show(false)}
                saved={(day) => {
                  show(false);
                  if (market || product || day < start || (end && day > end))
                    reset();
                  refresh();
                  select(0);
                }}
              />
            )}
          </>
        )}
      </main>
    </>
  );
}
