"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Loader2, Lock, Mail, RadioTower } from "lucide-react";
import { useForm } from "react-hook-form";
import { useLogin } from "@/hooks/use-auth";
import { LoginSchema, loginSchema } from "@/lib/validations/auth";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const router = useRouter();
  const loginMutation = useLogin();
  const [remember, setRemember] = useState(true);
  const form = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      await loginMutation.mutateAsync(values);
      router.replace("/dashboard");
    } catch {
      // Mutation toasts already handle user feedback.
    }
  });

  const emailErr = form.formState.errors.email?.message;
  const passwordErr = form.formState.errors.password?.message;

  return (
    <div className="grid min-h-dvh grid-cols-1 bg-[#0A0B0D] text-[#F4F2ED] lg:grid-cols-12">
      {/* Left Broadcast Panel */}
      <aside className="hidden flex-col justify-between border-r border-[#282D37] bg-[#121418] p-10 lg:col-span-6 lg:flex xl:p-14">
        <Link href="/" className="flex items-center gap-2.5 text-[#F59E0B]">
          <RadioTower className="size-5" />
          <span className="font-[family-name:var(--font-archivo)] text-xl font-extrabold tracking-tight text-[#F4F2ED]">
            CallAgent
          </span>
        </Link>

        <div className="max-w-lg space-y-6">
          <div className="inline-flex items-center gap-2 rounded-sm border border-[#282D37] bg-[#1A1D24] px-3 py-1">
            <span className="size-1.5 rounded-full bg-[#10B981]" />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A1A6B0]">
              Broadcast Desk Active
            </span>
          </div>
          <h1 className="font-[family-name:var(--font-archivo)] text-4xl font-extrabold leading-[1.06] tracking-tight text-white xl:text-5xl">
            Run outbound calls with zero dead air.
          </h1>
          <p className="text-base leading-relaxed text-[#A1A6B0]">
            Unified prospect triage, live objection scripts, multi-channel sequences, and call telemetry built for high-velocity SDR teams.
          </p>
          <div className="grid grid-cols-3 divide-x divide-[#282D37] rounded-sm border border-[#282D37] bg-[#0A0B0D]">
            {[
              { label: "Connect Rate", val: "38.4%", color: "text-[#F59E0B]" },
              { label: "Avg Response", val: "12ms", color: "text-[#38BDF8]" },
              { label: "Uptime", val: "99.9%", color: "text-[#10B981]" },
            ].map((m) => (
              <div key={m.label} className="p-4">
                <p className={cn("font-mono text-xl font-bold tabular-nums", m.color)}>{m.val}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[#8690A0]">{m.label}</p>
              </div>
            ))}
          </div>
        </div>

        <footer className="flex items-center justify-between border-t border-[#282D37] pt-6 font-mono text-[11px] text-[#6B7280]">
          <span>© 2026 CallAgent</span>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-[#F4F2ED]">Privacy</Link>
            <Link href="/security" className="hover:text-[#F4F2ED]">Security</Link>
            <Link href="/terms" className="hover:text-[#F4F2ED]">Terms</Link>
          </div>
        </footer>
      </aside>

      {/* Right Sign-in Form */}
      <main className="flex flex-col items-center justify-center px-6 py-12 lg:col-span-6">
        <div className="mb-8 flex w-full max-w-md items-center justify-between lg:hidden">
          <Link href="/" className="flex items-center gap-2 text-[#F59E0B]">
            <RadioTower className="size-5" />
            <span className="font-[family-name:var(--font-archivo)] text-lg font-extrabold text-[#F4F2ED]">
              CallAgent
            </span>
          </Link>
          <Link href="/register" className="text-sm font-semibold text-[#F59E0B]">Create account</Link>
        </div>

        <div className="w-full max-w-md rounded-sm border border-[#282D37] bg-[#121418] p-7 sm:p-9">
          <header className="mb-6 border-b border-[#282D37] pb-5">
            <h2 className="font-[family-name:var(--font-archivo)] text-2xl font-extrabold tracking-tight text-[#F4F2ED]">
              Welcome back
            </h2>
            <p className="mt-1 text-sm text-[#A1A6B0]">
              Sign in with your work email to open your calling desk.
            </p>
          </header>

          <form className="space-y-5" onSubmit={onSubmit} noValidate>
            <div className="space-y-2">
              <Label htmlFor="email" className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A1A6B0]">
                Work email
              </Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#6B7280]" aria-hidden />
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  {...form.register("email")}
                  placeholder="you@company.com"
                  className={cn(
                    "h-11 rounded-sm border border-[#282D37] bg-[#0A0B0D] pl-10 pr-4 text-sm text-[#F4F2ED] placeholder:text-[#6B7280] focus-visible:border-[#F59E0B] focus-visible:ring-0",
                    emailErr && "border-[#F43F5E]",
                  )}
                />
              </div>
              {emailErr ? <p className="font-mono text-[11px] text-[#FB7185]">{emailErr}</p> : null}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="password" className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A1A6B0]">
                  Password
                </Label>
                <span className="font-mono text-[10px] text-[#6B7280]">SSO / Admin reset</span>
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#6B7280]" aria-hidden />
                <Input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  {...form.register("password")}
                  placeholder="Enter your password"
                  className={cn(
                    "h-11 rounded-sm border border-[#282D37] bg-[#0A0B0D] pl-10 pr-4 text-sm text-[#F4F2ED] placeholder:text-[#6B7280] focus-visible:border-[#F59E0B] focus-visible:ring-0",
                    passwordErr && "border-[#F43F5E]",
                  )}
                />
              </div>
              {passwordErr ? <p className="font-mono text-[11px] text-[#FB7185]">{passwordErr}</p> : null}
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <Checkbox
                id="remember"
                checked={remember}
                onCheckedChange={(v) => setRemember(Boolean(v))}
                className="rounded-sm border-[#3B4250] data-[state=checked]:border-[#F59E0B] data-[state=checked]:bg-[#F59E0B] data-[state=checked]:text-[#0A0B0D]"
              />
              <Label htmlFor="remember" className="cursor-pointer text-xs font-normal text-[#A1A6B0]">
                Keep me signed in on this device
              </Label>
            </div>

            <Button
              type="submit"
              disabled={loginMutation.isPending}
              className="h-11 w-full rounded-sm bg-[#F59E0B] text-xs font-bold uppercase tracking-[0.14em] text-[#0A0B0D] hover:bg-[#FBBF24] disabled:opacity-60"
            >
              {loginMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Signing in…
                </>
              ) : (
                <>
                  Sign in
                  <ArrowRight className="ml-2 size-4" />
                </>
              )}
            </Button>
          </form>

          <p className="mt-6 border-t border-[#282D37] pt-5 text-center text-sm text-[#A1A6B0]">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="font-semibold text-[#F59E0B] underline-offset-4 hover:underline">
              Create one
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
