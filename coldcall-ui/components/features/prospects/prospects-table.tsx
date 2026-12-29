"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowUpDown,
  Building2,
  Mail,
  Phone,
  Search,
  Sparkles,
  Tag,
  User,
  Users,
} from "lucide-react";
import { ListLoading } from "@/components/features/shared/list-loading";
import { useAuthContext } from "@/context/AuthContext";
import { useGetProspects } from "@/hooks/use-prospects";
import type { ProspectResponse } from "@/types/prospects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

function shortId(id: string) {
  return id.length > 14 ? `${id.slice(0, 8)}…` : id;
}

function statusBadgeClass(status: string | undefined) {
  const s = (status ?? "").toLowerCase();
  if (s.includes("meeting")) return "bg-[#10B981]/20 text-[#34D399]";
  if (s.includes("contact")) return "bg-[#38BDF8]/20 text-[#7DD3FC]";
  if (s.includes("nurture")) return "bg-[#F59E0B]/20 text-[#FBBF24]";
  return "bg-[#282D37] text-[#D1D5DB]";
}

function extractTags(value: unknown): string[] {
  if (!value) return [];
  if (Array.isArray(value)) return value.map((v) => String(v)).filter(Boolean);
  if (typeof value === "object") {
    return Object.entries(value as Record<string, unknown>)
      .map(([k, v]) => (typeof v === "string" || typeof v === "number" ? `${k}: ${v}` : k))
      .slice(0, 8);
  }
  return [String(value)];
}

export function ProspectsTable({ initialItems = [] }: { initialItems?: ProspectResponse[] }) {
  const { isLoading: authLoading, isAuthenticated } = useAuthContext();
  const query = useGetProspects({ skip: 0, limit: 100 });
  const list = query.data?.data?.items ?? initialItems;
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortDesc, setSortDesc] = useState(true);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return list
      .filter((p) => {
        if (statusFilter !== "all" && (p.status ?? "").toLowerCase() !== statusFilter) return false;
        if (!q) return true;
        return (
          (p.id ?? "").toLowerCase().includes(q) ||
          (p.status ?? "").toLowerCase().includes(q) ||
          (p.preferred_channel ?? "").toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        const diff = Number(b.icp_score ?? 0) - Number(a.icp_score ?? 0);
        return sortDesc ? diff : -diff;
      });
  }, [list, search, statusFilter, sortDesc]);

  const selected = useMemo(() => {
    if (!filtered.length) return undefined;
    if (selectedId) {
      const found = filtered.find((p) => p.id === selectedId);
      if (found) return found;
    }
    return filtered[0];
  }, [filtered, selectedId]);

  const stats = useMemo(() => {
    const total = list.length;
    const highIcp = list.filter((p) => Number(p.icp_score ?? 0) >= 80).length;
    const newish = list.filter((p) => (p.status ?? "").toLowerCase() === "new").length;
    return { total, highIcp, newish };
  }, [list]);

  if (authLoading || query.isLoading) return <ListLoading rows={8} />;
  if (!isAuthenticated) return null;

  const painTags = extractTags(selected?.pain_points);
  const signalTags = extractTags(selected?.buying_signals);
  const statuses = Array.from(new Set(list.map((p) => (p.status ?? "").toLowerCase()).filter(Boolean)));

  return (
    <div className="mx-auto grid min-h-0 min-w-0 w-full max-w-[1600px] flex-1 grid-rows-[auto_minmax(0,1fr)] gap-5">
      {/* Header + Stats */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#282D37] pb-5 lg:flex-row lg:items-end">
        <div>
          <h1 className="font-[family-name:var(--font-archivo)] text-3xl font-extrabold tracking-tight text-[#F4F2ED]">
            Prospects Directory
          </h1>
          <p className="mt-1 text-sm text-[#A1A6B0]">
            Filter and inspect scored accounts, pain points, and buying-intent signals.
          </p>
        </div>
        <div className="grid grid-cols-3 divide-x divide-[#282D37] rounded-sm border border-[#282D37] bg-[#121418]">
          {[
            { label: "Total", value: stats.total, color: "text-[#F4F2ED]" },
            { label: "ICP 80+", value: stats.highIcp, color: "text-[#F59E0B]" },
            { label: "New", value: stats.newish, color: "text-[#38BDF8]" },
          ].map((item) => (
            <div key={item.label} className="px-5 py-3 text-center">
              <div className={cn("font-mono text-xl font-bold tabular-nums", item.color)}>{item.value}</div>
              <div className="font-mono text-[9px] uppercase tracking-wider text-[#8690A0]">{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Master-Detail Split */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left List */}
        <div className="flex min-h-0 flex-col overflow-hidden rounded-sm border border-[#282D37] bg-[#121418] lg:col-span-5">
          <div className="space-y-2.5 border-b border-[#282D37] p-3">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-[#6B7280]" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search ID, status, channel…"
                  className="h-9 rounded-sm border-[#282D37] bg-[#0A0B0D] pl-9 text-xs text-[#F4F2ED]"
                />
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setSortDesc((s) => !s)}
                className="h-9 gap-1.5 rounded-sm border-[#282D37] bg-[#0A0B0D] px-2.5 font-mono text-[10px] uppercase text-[#A1A6B0] hover:text-white"
              >
                <ArrowUpDown className="size-3" />
                {sortDesc ? "ICP ↓" : "ICP ↑"}
              </Button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["all", ...statuses].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={cn(
                    "rounded-sm px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors",
                    statusFilter === st
                      ? "bg-[#F59E0B] text-[#0A0B0D]"
                      : "border border-[#282D37] bg-[#0A0B0D] text-[#A1A6B0] hover:text-white",
                  )}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="custom-scrollbar min-h-0 flex-1 divide-y divide-[#282D37] overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="p-8 text-center text-xs text-[#8690A0]">
                <Users className="mx-auto mb-2 size-6 opacity-50" />
                No prospects match the active filters.
              </div>
            ) : (
              filtered.map((item) => {
                const active = selected?.id === item.id;
                const score = Number(item.icp_score ?? 0);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={cn(
                      "flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors",
                      active ? "bg-[#1A1D24]" : "hover:bg-[#171A21]",
                    )}
                  >
                    <div className="min-w-0">
                      <p className="truncate font-mono text-xs font-semibold text-[#F4F2ED]">
                        {shortId(item.id)}
                      </p>
                      <div className="mt-1.5 flex items-center gap-2">
                        <span className={cn("rounded-sm px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase", statusBadgeClass(item.status))}>
                          {item.status ?? "new"}
                        </span>
                        {item.preferred_channel ? (
                          <span className="font-mono text-[10px] uppercase text-[#8690A0]">
                            {item.preferred_channel}
                          </span>
                        ) : null}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={cn("font-mono text-sm font-bold tabular-nums", score >= 80 ? "text-[#F59E0B]" : "text-[#A1A6B0]")}>
                        {score}
                      </span>
                      <span className="block font-mono text-[9px] uppercase text-[#6B7280]">ICP</span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Profile Dossier */}
        <div className="flex min-h-0 flex-col overflow-hidden rounded-sm border border-[#282D37] bg-[#121418] lg:col-span-7">
          {!selected ? (
            <div className="flex flex-1 items-center justify-center p-10 text-sm text-[#8690A0]">
              Select a prospect record to inspect details.
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#282D37] bg-[#161920] px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-sm border border-[#F59E0B]/40 bg-[#F59E0B]/15 text-[#F59E0B]">
                    <User className="size-4" />
                  </div>
                  <div>
                    <h2 className="font-[family-name:var(--font-archivo)] text-base font-bold text-[#F4F2ED]">
                      Prospect {shortId(selected.id)}
                    </h2>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#A1A6B0]">
                      Preferred channel: {selected.preferred_channel ?? "call"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={cn("rounded-sm font-mono text-[10px] uppercase", statusBadgeClass(selected.status))}>
                    {selected.status ?? "new"}
                  </Badge>
                  <span className="rounded-sm border border-[#282D37] bg-[#0A0B0D] px-2.5 py-1 font-mono text-xs font-bold text-[#F59E0B] tabular-nums">
                    ICP {selected.icp_score ?? 0}
                  </span>
                </div>
              </div>

              <div className="custom-scrollbar flex-1 space-y-5 overflow-y-auto p-6">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-sm border border-[#282D37] bg-[#0A0B0D] p-3.5">
                    <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#8690A0]">
                      <Tag className="size-3" /> Record ID
                    </span>
                    <p className="mt-1 truncate font-mono text-xs text-[#F4F2ED]">{selected.id}</p>
                  </div>
                  <div className="rounded-sm border border-[#282D37] bg-[#0A0B0D] p-3.5">
                    <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#8690A0]">
                      <Building2 className="size-3" /> Campaign ID
                    </span>
                    <p className="mt-1 truncate font-mono text-xs text-[#F4F2ED]">
                      {selected.campaign_id ?? "Unassigned"}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="mb-2.5 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#38BDF8]">
                    <Sparkles className="size-3" /> Buying Signals
                  </h3>
                  {signalTags.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {signalTags.map((t, i) => (
                        <span key={i} className="rounded-sm border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-1 font-mono text-[11px] text-[#7DD3FC]">
                          {t}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-[#6B7280]">No buying signals logged yet for this prospect.</p>
                  )}
                </div>

                <div>
                  <h3 className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F59E0B]">
                    Identified Pain Points
                  </h3>
                  {painTags.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {painTags.map((t, i) => (
                        <span key={i} className="rounded-sm border border-[#282D37] bg-[#1A1D24] px-2.5 py-1 text-xs text-[#F4F2ED]">
                          {t}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-[#6B7280]">No pain points captured yet.</p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-[#282D37] bg-[#161920] px-6 py-3.5">
                <Button size="sm" asChild className="gap-1.5 rounded-sm bg-[#F59E0B] text-xs font-bold text-[#0A0B0D] hover:bg-[#FBBF24]">
                  <Link href="/calls">
                    <Phone className="size-3.5" />
                    Start Call
                  </Link>
                </Button>
                <Button size="sm" variant="outline" asChild className="gap-1.5 rounded-sm border-[#282D37] bg-[#0A0B0D] text-xs text-[#F4F2ED] hover:border-[#38BDF8]">
                  <Link href="/campaigns">
                    <Mail className="size-3.5" />
                    Open Campaigns
                  </Link>
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
