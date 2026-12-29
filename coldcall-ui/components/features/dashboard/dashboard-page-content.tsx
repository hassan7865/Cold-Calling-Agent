"use client";

import { DashboardOverview } from "@/components/features/dashboard/dashboard-overview";
import { ListLoading } from "@/components/features/shared/list-loading";
import { useAuthContext } from "@/context/AuthContext";
import { useGetReportsSummary } from "@/hooks/use-reports";

export function DashboardPageContent() {
  const { isLoading: authLoading, isAuthenticated } = useAuthContext();
  const summaryQuery = useGetReportsSummary();

  if (authLoading || summaryQuery.isLoading) {
    return (
      <section className="rounded-sm border border-[#282D37] bg-[#121418] p-6">
        <ListLoading rows={4} />
      </section>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="mx-auto grid h-full min-h-0 min-w-0 w-full max-w-[1600px] grid-rows-[auto_minmax(0,1fr)] gap-6">
      <div className="min-w-0 border-b border-[#282D37] pb-5">
        <header className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-[family-name:var(--font-archivo)] text-3xl font-extrabold tracking-tight text-[#F4F2ED]">
              Pipeline Pulse
            </h1>
            <p className="mt-1 text-sm text-[#A1A6B0]">
              Monitor today&apos;s dial volume, connection quality, and outbound revenue attribution.
            </p>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F59E0B]">
            Broadcast Desk · Active
          </span>
        </header>
      </div>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col text-[#F4F2ED]">
        <div
          className="custom-scrollbar min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-y-contain pb-2"
          role="region"
          aria-label="Dashboard overview"
        >
          <DashboardOverview summary={summaryQuery.data ?? null} />
        </div>
      </div>
    </div>
  );
}
