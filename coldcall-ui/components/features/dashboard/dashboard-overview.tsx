"use client";

import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  CalendarCheck,
  Megaphone,
  Percent,
  Phone,
  PhoneCall,
  Timer,
  TrendingUp,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ReportsSummaryResponse } from "@/types/reports";

function formatConnectRate(value: number | undefined): string {
  if (value == null || Number.isNaN(value)) return "—";
  const n = value <= 1 && value > 0 ? value * 100 : value;
  return `${Math.round(n)}%`;
}

function formatDuration(seconds: number | undefined): string {
  if (seconds == null || Number.isNaN(seconds) || seconds <= 0) return "—";
  if (seconds < 60) return `${Math.round(seconds)}s`;
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return s > 0 ? `${m}m ${s}s` : `${m}m`;
}

function TelemetryPlate({
  title,
  value,
  hint,
  icon: Icon,
  accent,
  progress,
}: {
  title: string;
  value: string;
  hint: string;
  icon: LucideIcon;
  accent: string;
  progress?: number;
}) {
  return (
    <div className="flex flex-col justify-between bg-[#121418] p-5 transition-colors hover:bg-[#171A21]">
      <div className="flex items-start justify-between gap-2">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A1A6B0]">
          {title}
        </p>
        <Icon className={cn("size-4 shrink-0", accent)} aria-hidden />
      </div>
      <div className="mt-4">
        <p className="font-[family-name:var(--font-archivo)] text-3xl font-extrabold tabular-nums tracking-tight text-[#F4F2ED]">
          {value}
        </p>
        <p className="mt-1 text-xs text-[#8690A0]">{hint}</p>
        {typeof progress === "number" ? (
          <div className="mt-3 h-1 w-full overflow-hidden bg-[#22262F]">
            <div
              className="h-full bg-[#F59E0B]"
              style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function DashboardOverview({ summary }: { summary: ReportsSummaryResponse | null }) {
  const s = summary ?? undefined;
  const callsToday = s?.calls_today ?? 0;
  const connectRaw = s?.connect_rate ?? 0;
  const connectPct = connectRaw <= 1 && connectRaw > 0 ? Math.round(connectRaw * 100) : Math.round(connectRaw);

  return (
    <div className="space-y-6">
      {/* Hairline Telemetry Strip */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A1A6B0]">
            Live Broadcast Telemetry
          </h2>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#10B981]">
            <span className="size-1.5 rounded-full bg-[#10B981]" />
            SYNCED
          </span>
        </div>
        <div className="grid grid-cols-1 divide-y divide-[#282D37] overflow-hidden rounded-sm border border-[#282D37] sm:grid-cols-2 sm:divide-x lg:grid-cols-5 lg:divide-y-0">
          <TelemetryPlate
            title="Calls Today"
            value={String(callsToday)}
            hint="Daily target: 60 dials"
            icon={PhoneCall}
            accent="text-[#F59E0B]"
            progress={(callsToday / 60) * 100}
          />
          <TelemetryPlate
            title="Connect Rate"
            value={formatConnectRate(s?.connect_rate)}
            hint="Live decision makers reached"
            icon={Percent}
            accent="text-[#38BDF8]"
            progress={connectPct}
          />
          <TelemetryPlate
            title="Meetings Booked"
            value={String(s?.meetings_booked ?? 0)}
            hint="Confirmed calendar holds"
            icon={CalendarCheck}
            accent="text-[#10B981]"
          />
          <TelemetryPlate
            title="Pipeline Added"
            value={s?.pipeline_added != null ? `$${Math.round(s.pipeline_added).toLocaleString()}` : "—"}
            hint="Attributed outbound value"
            icon={TrendingUp}
            accent="text-[#F59E0B]"
          />
          <TelemetryPlate
            title="Avg Duration"
            value={formatDuration(s?.avg_duration)}
            hint="Per connected conversation"
            icon={Timer}
            accent="text-[#A1A6B0]"
          />
        </div>
      </div>

      {/* Operations Quick-Launch Dock */}
      <div>
        <h2 className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A1A6B0]">
          Operations Dock
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              href: "/calls",
              title: "Launch Call Cockpit",
              desc: "Open the live calling desk with objection quick-fire scripts and instant outcome logging.",
              icon: Phone,
              meta: "LIVE DESK",
              color: "border-[#F59E0B]/40 hover:border-[#F59E0B]",
            },
            {
              href: "/prospects",
              title: "Triage Prospects",
              desc: "Search, filter, and sort scored B2B accounts with pain points and buying-intent signals.",
              icon: Users,
              meta: "DIRECTORY",
              color: "border-[#282D37] hover:border-[#38BDF8]",
            },
            {
              href: "/campaigns",
              title: "Manage Campaigns",
              desc: "Create, pause, or activate multi-channel outbound sequences across call, email, and LinkedIn.",
              icon: Megaphone,
              meta: "SEQUENCES",
              color: "border-[#282D37] hover:border-[#10B981]",
            },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex flex-col justify-between rounded-sm border bg-[#121418] p-5 transition-colors hover:bg-[#171A21]",
                item.color,
              )}
            >
              <div className="flex items-center justify-between">
                <span className="rounded-sm border border-[#282D37] bg-[#1A1D24] p-2 text-[#F59E0B]">
                  <item.icon className="size-4" />
                </span>
                <span className="flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#8690A0] group-hover:text-[#F4F2ED]">
                  {item.meta}
                  <ArrowUpRight className="size-3.5" />
                </span>
              </div>
              <div className="mt-5">
                <h3 className="font-[family-name:var(--font-archivo)] text-base font-bold text-[#F4F2ED]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A1A6B0]">{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
