"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { authKeys } from "@/lib/query-keys";
import { authApi } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Bolt, Gauge, Sparkles, Activity } from "lucide-react";

function HeroSection() {
  return (
    <section className="relative flex min-h-[85vh] flex-col justify-center px-6 pt-20 md:px-12 lg:px-24">
      <div className="relative z-10 max-w-4xl">
        <div className="mb-6 inline-flex items-center gap-2 rounded-sm border border-[#2E333D] bg-[#16181C] px-3 py-1.5">
          <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F59E0B]">
            Broadcast Desk · Line Ready
          </span>
        </div>

        <h1 className="mb-6 font-[family-name:var(--font-archivo)] text-4xl font-extrabold leading-[1.06] tracking-tight text-[#F2EFE9] md:text-6xl lg:text-7xl">
          The <span className="text-[#F59E0B]">Emission Desk</span> for Outbound Velocity.
        </h1>

        <p className="mb-10 max-w-2xl text-lg leading-relaxed text-[#A1A6B0] md:text-xl">
          High-density outbound calling for precision-focused revenue teams. Control the flow of every conversation with millisecond telemetry.
        </p>

        <div className="flex flex-wrap gap-4">
          <Button
            size="lg"
            className="h-12 rounded-sm bg-[#F59E0B] px-8 text-xs font-bold uppercase tracking-widest text-[#101113] hover:bg-[#FBBF24] active:scale-[0.98]"
            asChild
          >
            <Link href="/login">Initialize Desk</Link>
          </Button>
        </div>
      </div>

      <div className="relative mt-16 w-full overflow-hidden rounded-sm border border-[#2E333D] bg-[#16181C] lg:mt-20">
        <div className="flex items-center justify-between border-b border-[#2E333D] bg-[#1C1F24] px-4 py-2.5">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#A1A6B0]">
              Call_Telemetry_v4.0.2
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#38BDF8]">CH-01 · LIVE</span>
        </div>

        <div className="grid min-h-[380px] grid-cols-1 md:grid-cols-12">
          <div className="col-span-1 border-b border-[#2E333D] bg-[#101113] p-6 md:col-span-3 md:border-b-0 md:border-r">
            <div className="mb-6 font-mono text-[10px] font-bold uppercase tracking-widest text-[#F59E0B]">Active Queue</div>
            <div className="space-y-3">
              <div className="rounded-sm border border-[#F59E0B]/50 bg-[#1C1F24] p-3">
                <div className="text-sm font-semibold text-[#F2EFE9]">Jonathan Vance</div>
                <div className="text-xs text-[#A1A6B0]">Global Logistics Hub</div>
              </div>
              <div className="rounded-sm border border-[#2E333D] bg-[#16181C] p-3 opacity-70">
                <div className="text-sm font-semibold text-[#F2EFE9]">Sarah Miller</div>
                <div className="text-xs text-[#A1A6B0]">TechFlow Systems</div>
              </div>
            </div>
          </div>

          <div className="relative col-span-1 p-8 md:col-span-6">
            <div className="absolute right-6 top-6">
              <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B]">
                <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
                <span>00:42:12</span>
              </div>
            </div>

            <div className="mb-4 font-mono text-[10px] font-bold uppercase tracking-widest text-[#A1A6B0]">AI SCRIPT ENGINE</div>

            <div className="text-xl font-medium leading-relaxed text-[#F2EFE9]">
              &ldquo;I understand your concern regarding the integration timeline. Most of our partners at{" "}
              <span className="bg-[#F59E0B]/15 px-1.5 py-0.5 text-[#FBBF24]">Global Logistics</span> see a full sync within{" "}
              <span className="underline decoration-[#F59E0B] underline-offset-4">14 days</span>.&rdquo;
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4">
              <div className="rounded-sm border border-[#2E333D] bg-[#1C1F24] p-4">
                <div className="mb-2 font-mono text-[10px] font-bold uppercase text-[#F59E0B]">Next Suggested Pivot</div>
                <div className="text-sm text-[#F2EFE9]">Cost Efficiency vs. Legacy Systems</div>
              </div>
              <div className="rounded-sm border border-[#2E333D] bg-[#1C1F24] p-4">
                <div className="mb-2 font-mono text-[10px] font-bold uppercase text-[#38BDF8]">Client Sentiment</div>
                <div className="text-sm text-[#F2EFE9]">Neutral - Rising Interest</div>
              </div>
            </div>
          </div>

          <div className="col-span-1 border-t border-[#2E333D] bg-[#101113] p-6 md:col-span-3 md:border-l md:border-t-0">
            <div className="mb-6 font-mono text-[10px] font-bold uppercase tracking-widest text-[#F59E0B]">Real-time Telemetry</div>
            <div className="space-y-6">
              <div>
                <div className="mb-2 flex justify-between font-mono text-xs font-semibold uppercase">
                  <span className="text-[#A1A6B0]">Latency</span>
                  <span className="text-[#F59E0B]">85ms</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden bg-[#242830]">
                  <div className="h-full w-[85%] bg-[#F59E0B]" />
                </div>
              </div>
              <div>
                <div className="mb-2 flex justify-between font-mono text-xs font-semibold uppercase">
                  <span className="text-[#A1A6B0]">Confidence</span>
                  <span className="text-[#38BDF8]">92%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden bg-[#242830]">
                  <div className="h-full w-[92%] bg-[#38BDF8]" />
                </div>
              </div>
              <div className="border-t border-[#2E333D] pt-4">
                <Activity className="mb-2 h-7 w-7 text-[#F59E0B]" />
                <div className="text-xs text-[#A1A6B0]">Live sentiment analysis powered by neural engine v4.2</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon: Icon, title, description, stats }: { icon: React.ElementType; title: string; description: string; stats?: string }) {
  return (
    <Card className="relative overflow-hidden p-6 bg-surface-container border-outline-variant/20 hover:border-primary/30 transition-colors group">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <Icon className="w-10 h-10 text-primary mb-4 relative z-10" />
      <h3 className="text-xl font-bold mb-2 relative z-10">{title}</h3>
      <p className="text-sm text-on-surface-variant relative z-10">{description}</p>
      {stats && (
        <div className="mt-6 pt-4 border-t border-outline-variant/15">
          <span className="text-3xl font-extrabold text-primary">{stats}</span>
          <span className="text-[10px] uppercase font-bold text-on-surface-variant ml-2">Increase</span>
        </div>
      )}
    </Card>
  );
}

function FeaturesSection() {
  return (
    <section className="py-24 lg:py-32 px-6 md:px-12 lg:px-24">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight mb-4">Precision at Scale.</h2>
          <p className="text-on-surface-variant text-base md:text-lg">Engineered for teams that demand sub-millisecond response times and flawless execution.</p>
        </div>
        <div className="text-right">
          <span className="text-primary font-mono text-xs tracking-widest">SYSTEM_OPTIMIZATION_LOAD: 12%</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <FeatureCard
          icon={Bolt}
          title="Objection Quick-fire"
          description="Instantly served counter-arguments based on historical win rates and real-time competitor data."
        />
        <FeatureCard
          icon={Sparkles}
          title="AI Pre-filled Summaries"
          description="Zero post-call work. Our terminal drafts CRM entries as the conversation happens."
          stats="85%"
        />
        <FeatureCard
          icon={Gauge}
          title="High-Velocity Campaigns"
          description="Automated dialing sequences that adapt to prospect timezone and behavior patterns."
        />
      </div>
    </section>
  );
}

function MetricsSection() {
  const metrics = [
    { value: "99.9%", label: "System Uptime" },
    { value: "12ms", label: "Global Latency" },
    { value: "10M+", label: "Calls Processed" },
  ];

  return (
    <section className="py-24 lg:py-32 bg-surface-container-lowest relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="w-full h-full" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #F59E0B 1px, transparent 0)", backgroundSize: "40px 40px" }}></div>
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="text-xs font-bold text-primary uppercase tracking-[0.4em] mb-4">Infrastructure Integrity</p>
          <h2 className="text-3xl md:text-5xl font-extrabold">Zero Room for Error.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {metrics.map((metric, index) => (
            <div key={index}>
              <div className="text-5xl md:text-7xl font-extrabold text-on-surface mb-3 drop-shadow-[0_0_12px_rgba(78,222,163,0.4)]">{metric.value}</div>
              <div className="text-xs font-bold uppercase tracking-widest text-primary">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-32 px-6 flex flex-col items-center text-center">
      <div className="relative max-w-3xl rounded-2xl border border-outline-variant/20 p-12 lg:p-16 overflow-hidden">
        <h2 className="text-3xl md:text-5xl font-extrabold text-on-surface mb-6 leading-tight relative z-10">
          Ready to synchronize?
        </h2>
        <p className="text-on-surface-variant text-lg mb-10 relative z-10">
          Initialize your terminal today and experience the future of high-density sales automation.
        </p>

        <div className="flex justify-center relative z-10">
          <Button size="lg" className="h-14 px-10 rounded-xl bg-primary text-on-primary text-sm font-bold uppercase tracking-widest shadow-[0_0_30px_rgba(78,222,163,0.3)] hover:scale-105 active:scale-95 transition-all" asChild>
            <Link href="/login">Initialize your terminal</Link>
          </Button>
        </div>

        <div className="mt-10 text-[10px] font-mono text-on-surface-variant uppercase tracking-widest">
          v6.1.0-STABLE // ENCRYPTION: AES-256-GCM
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const links = [
    { label: "Privacy Protocol", href: "/privacy" },
    { label: "Security Audit", href: "/security" },
    { label: "Terms of Service", href: "/terms" },
  ];

  return (
    <footer className="w-full border-t border-outline-variant/15 bg-surface-container-lowest">
      <div className="max-w-5xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-lg font-bold text-primary uppercase tracking-widest">CallAgent</div>
        <div className="flex flex-wrap justify-center gap-6">
          {links.map((link, index) => (
            <Link
              key={index}
              href={link.href}
              className="text-[10px] uppercase tracking-[0.2em] font-medium text-on-surface-variant hover:text-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="text-[10px] uppercase tracking-[0.2em] font-medium text-on-surface-variant">
          © {new Date().getFullYear()} CALLAGENT KINETIC SYSTEMS. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
}

function Nav() {
  return (
    <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-6 md:px-12 py-4 backdrop-blur-xl bg-surface-dim/80 border-b border-outline-variant/10">
      <Link href="/" className="text-xl font-extrabold tracking-widest text-primary uppercase">CallAgent</Link>
      <Button className="bg-primary-container text-on-primary-container px-5 py-2 rounded-lg font-bold uppercase tracking-wider text-xs hover:bg-primary transition-all active:scale-95" asChild>
        <Link href="/login">Connect Terminal</Link>
      </Button>
    </nav>
  );
}

export default function LandingPage() {
  const router = useRouter();
  const [hasCheckedAuth, setHasCheckedAuth] = useState(false);
  
  const { data, isLoading } = useQuery({
    queryKey: authKeys.me(),
    queryFn: authApi.me,
    retry: false,
    staleTime: 0,
  });

  useEffect(() => {
    if (!isLoading && !hasCheckedAuth) {
      setHasCheckedAuth(true);
      if (data?.data) {
        router.replace("/dashboard");
      }
    }
  }, [isLoading, data, router, hasCheckedAuth]);

  return (
    <div className="min-h-screen bg-surface-dim text-on-surface selection:bg-primary/30 selection:text-on-primary">
      <Nav />
      <main className="pt-16">
        <HeroSection />
        <FeaturesSection />
        <MetricsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}