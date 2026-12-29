"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Mic,
  MicOff,
  NotebookPen,
  Pause,
  PhoneOff,
  Play,
  Radio,
  Sparkles,
  Timer,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const OBJECTIONS: { id: string; label: string; rebuttal: string }[] = [
  {
    id: "email",
    label: "Send an email",
    rebuttal:
      "Happy to send a brief summary. So I only include what matters to Linear, is ramp time or pipeline visibility the bigger priority this quarter?",
  },
  {
    id: "busy",
    label: "Too busy right now",
    rebuttal:
      "Totally fair — I caught you cold. Take 20 seconds: if this looks relevant, we book 12 minutes Thursday; if not, I close the loop permanently. Fair?",
  },
  {
    id: "competitor",
    label: "Using competitor",
    rebuttal:
      "Most teams we speak with already run a sequencer. The difference is live signal routing and instant objection pivots during the call itself — worth comparing before renewal?",
  },
  {
    id: "budget",
    label: "No budget",
    rebuttal:
      "Understood — not asking to spend budget today. Most leaders benchmark us now so they know whether consolidating two tools saves spend next cycle.",
  },
];

function formatTimer(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function ActiveCallPanel() {
  const [seconds, setSeconds] = useState(154);
  const [muted, setMuted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [ended, setEnded] = useState(false);
  const [activeObjection, setActiveObjection] = useState<string | null>(null);
  const [outcome, setOutcome] = useState("followup");
  const [notes, setNotes] = useState(
    "Confirmed Q3 outbound expansion. Prospect wants a 15-min walkthrough of live objection routing and HubSpot auto-logging.",
  );

  useEffect(() => {
    if (paused || ended) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [paused, ended]);

  const selectedRebuttal = OBJECTIONS.find((o) => o.id === activeObjection);

  const handleLog = () => {
    toast.success(`Call logged as "${outcome.replace("_", " ")}" (${formatTimer(seconds)})`);
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto pr-1">
      {/* Broadcast Call Header */}
      <div className="rounded-sm border border-[#282D37] bg-[#121418] p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-sm border border-[#F59E0B]/40 bg-[#F59E0B]/15 font-mono text-sm font-bold text-[#F59E0B]">
              KS
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-[family-name:var(--font-archivo)] text-xl font-extrabold tracking-tight text-[#F4F2ED]">
                  Karri Saarinen
                </h1>
                <Badge
                  className={cn(
                    "rounded-sm font-mono text-[10px] font-bold uppercase tracking-wider",
                    ended
                      ? "bg-[#282D37] text-[#A1A6B0]"
                      : paused
                        ? "bg-[#F59E0B]/20 text-[#FBBF24]"
                        : "bg-[#10B981]/20 text-[#34D399]",
                  )}
                >
                  {ended ? "Ended" : paused ? "On Hold" : "Live Call"}
                </Badge>
              </div>
              <p className="mt-0.5 text-xs text-[#A1A6B0]">
                Linear · CEO · Series B SaaS · Inbound intent score 94
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 rounded-sm border border-[#282D37] bg-[#0A0B0D] px-3 py-2 font-mono text-sm font-bold text-[#F59E0B] tabular-nums">
              <Timer className="size-4" />
              {formatTimer(seconds)}
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setMuted((m) => !m)}
              className={cn(
                "rounded-sm border-[#282D37] bg-[#1A1D24] text-[#F4F2ED] hover:bg-[#22262F]",
                muted && "border-[#F59E0B] text-[#F59E0B]",
              )}
              disabled={ended}
            >
              {muted ? <MicOff className="mr-1.5 size-3.5" /> : <Mic className="mr-1.5 size-3.5" />}
              {muted ? "Muted" : "Mute"}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setPaused((p) => !p)}
              className="rounded-sm border-[#282D37] bg-[#1A1D24] text-[#F4F2ED] hover:bg-[#22262F]"
              disabled={ended}
            >
              {paused ? <Play className="mr-1.5 size-3.5" /> : <Pause className="mr-1.5 size-3.5" />}
              {paused ? "Resume" : "Hold"}
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={() => {
                if (ended) {
                  setEnded(false);
                  setPaused(false);
                  setSeconds(0);
                } else {
                  setEnded(true);
                }
              }}
              className={cn(
                "rounded-sm font-semibold",
                ended
                  ? "bg-[#10B981] text-[#052E16] hover:bg-[#34D399]"
                  : "bg-[#E11D48] text-white hover:bg-[#F43F5E]",
              )}
            >
              {ended ? <Radio className="mr-1.5 size-3.5" /> : <PhoneOff className="mr-1.5 size-3.5" />}
              {ended ? "Redial" : "End call"}
            </Button>
          </div>
        </div>
      </div>

      {/* 3-Pane Cockpit */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left + Center: Script & Objections */}
        <div className="space-y-5 lg:col-span-7">
          <div className="rounded-sm border border-[#282D37] bg-[#121418] p-5">
            <Tabs defaultValue="intro">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#282D37] pb-3">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F59E0B]">
                  Live Script Engine
                </p>
                <TabsList className="rounded-sm border border-[#282D37] bg-[#0A0B0D] p-0.5">
                  <TabsTrigger value="intro" className="rounded-sm px-3 text-xs data-[state=active]:bg-[#F59E0B] data-[state=active]:text-[#0A0B0D]">
                    Intro
                  </TabsTrigger>
                  <TabsTrigger value="value" className="rounded-sm px-3 text-xs data-[state=active]:bg-[#F59E0B] data-[state=active]:text-[#0A0B0D]">
                    Value Prop
                  </TabsTrigger>
                  <TabsTrigger value="close" className="rounded-sm px-3 text-xs data-[state=active]:bg-[#F59E0B] data-[state=active]:text-[#0A0B0D]">
                    Close
                  </TabsTrigger>
                </TabsList>
              </div>
              <TabsContent value="intro" className="text-sm leading-relaxed text-[#F4F2ED]">
                &ldquo;Hey Karri — calling because we noticed Linear is scaling outbound coverage across North America. Teams in that stage usually lose hours logging calls and switching scripts mid-conversation. Got 30 seconds for how we cut that down?&rdquo;
              </TabsContent>
              <TabsContent value="value" className="text-sm leading-relaxed text-[#F4F2ED]">
                &ldquo;We unify prospect research, live objection pivots, and automatic CRM call summaries in one zero-latency desk so reps stay in the conversation instead of hunting through tabs.&rdquo;
              </TabsContent>
              <TabsContent value="close" className="text-sm leading-relaxed text-[#F4F2ED]">
                &ldquo;If we show a 15-minute live run tailored to your SDR workflow, does Thursday morning or Friday afternoon work better?&rdquo;
              </TabsContent>
            </Tabs>
          </div>

          <div className="rounded-sm border border-[#282D37] bg-[#121418] p-5">
            <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#38BDF8]">
              Objection Quick-Fire
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {OBJECTIONS.map((obj) => (
                <button
                  key={obj.id}
                  type="button"
                  onClick={() => setActiveObjection(obj.id)}
                  className={cn(
                    "rounded-sm border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors",
                    activeObjection === obj.id
                      ? "border-[#F59E0B] bg-[#F59E0B]/15 text-[#FBBF24]"
                      : "border-[#282D37] bg-[#0A0B0D] text-[#D1D5DB] hover:border-[#38BDF8] hover:text-white",
                  )}
                >
                  {obj.label}
                </button>
              ))}
            </div>
            {selectedRebuttal ? (
              <div className="mt-4 rounded-sm border border-[#F59E0B]/40 bg-[#F59E0B]/10 p-4">
                <p className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#F59E0B]">
                  Suggested Pivot · {selectedRebuttal.label}
                </p>
                <p className="text-sm leading-relaxed text-[#F4F2ED]">&ldquo;{selectedRebuttal.rebuttal}&rdquo;</p>
              </div>
            ) : null}
          </div>
        </div>

        {/* Right: AI Pre-filled Disposition Logger */}
        <div className="rounded-sm border border-[#282D37] bg-[#121418] p-5 lg:col-span-5">
          <div className="mb-4 flex items-center justify-between border-b border-[#282D37] pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-[#F59E0B]" />
              <h2 className="font-[family-name:var(--font-archivo)] text-sm font-bold text-[#F4F2ED]">
                Post-Call Disposition
              </h2>
            </div>
            <span className="rounded-sm bg-[#38BDF8]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#38BDF8]">
              AI DRAFT
            </span>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#A1A6B0]">
                Call Outcome
              </label>
              <Select value={outcome} onValueChange={setOutcome}>
                <SelectTrigger className="h-10 w-full rounded-sm border-[#282D37] bg-[#0A0B0D] text-sm text-[#F4F2ED]">
                  <SelectValue placeholder="Select outcome" />
                </SelectTrigger>
                <SelectContent className="rounded-sm border-[#282D37] bg-[#121418] text-[#F4F2ED]">
                  <SelectItem value="meeting_booked">Meeting booked</SelectItem>
                  <SelectItem value="followup">Follow-up scheduled</SelectItem>
                  <SelectItem value="voicemail">Left voicemail</SelectItem>
                  <SelectItem value="no_interest">Not interested</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#A1A6B0]">
                <NotebookPen className="size-3" />
                Call Notes
              </label>
              <Textarea
                rows={6}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="rounded-sm border-[#282D37] bg-[#0A0B0D] text-sm leading-relaxed text-[#F4F2ED] focus-visible:border-[#F59E0B] focus-visible:ring-0"
              />
            </div>

            <Button
              type="button"
              onClick={handleLog}
              className="h-10 w-full gap-2 rounded-sm bg-[#F59E0B] text-xs font-bold uppercase tracking-[0.12em] text-[#0A0B0D] hover:bg-[#FBBF24]"
            >
              <CheckCircle2 className="size-4" />
              Submit &amp; Log Call
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
