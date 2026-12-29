"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, RadioTower, LayoutDashboard, Phone, TrendingUp, Users, Megaphone, LogOut, Menu } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useAuthContext } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/prospects", label: "Prospects", icon: Users },
  { href: "/campaigns", label: "Campaigns", icon: Megaphone },
  { href: "/calls", label: "Call Log", icon: Phone },
  { href: "/reports", label: "Reports", icon: TrendingUp },
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuthContext();
  const pathname = usePathname();

  const navLinkClass = (href: string) =>
    cn(
      "gap-2 rounded-sm px-3 text-sm font-medium transition-colors",
      pathname === href || pathname.startsWith(`${href}/`)
        ? "bg-[#F59E0B] font-semibold text-[#101113] hover:bg-[#F59E0B]/95 hover:text-[#101113]"
        : "text-[#A1A6B0] hover:bg-[#242830] hover:text-[#F2EFE9]",
    );

  return (
    <div className="flex h-dvh min-h-0 flex-col overflow-hidden bg-[#101113] text-[#F2EFE9]">
      <header className="z-50 shrink-0 border-b border-[#2E333D] bg-[#16181C]">
        <div className="mx-auto flex h-14 max-w-screen-2xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
          <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-8">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="shrink-0 md:hidden" aria-label="Open menu">
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[min(100%,20rem)] border-outline-variant/20 bg-surface-container-low p-0">
                <SheetHeader className="border-b border-outline-variant/15 px-4 py-4 text-left">
                  <SheetTitle className="flex items-center gap-2 text-primary">
                    <RadioTower className="size-5" />
                    CallAgent
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-1 p-3">
                  {nav.map((item) => {
                    const Icon = item.icon;
                    return (
                      <SheetClose key={item.href} asChild>
                        <Link
                          href={item.href}
                          className={cn(
                            "flex items-center gap-3 rounded-sm px-3 py-3 text-sm font-medium",
                            pathname === item.href || pathname.startsWith(`${item.href}/`)
                              ? "bg-[#F59E0B] font-semibold text-[#0A0B0D]"
                              : "text-[#A1A6B0] hover:bg-[#1A1D24] hover:text-[#F4F2ED]",
                          )}
                        >
                          <Icon className="size-5 shrink-0 opacity-80" />
                          {item.label}
                        </Link>
                      </SheetClose>
                    );
                  })}
                </nav>
              </SheetContent>
            </Sheet>
            <Link href="/dashboard" className="flex min-w-0 items-center gap-2 text-lg font-bold tracking-tight text-primary sm:text-xl">
              <RadioTower className="size-5 shrink-0" />
              <span className="truncate">CallAgent</span>
            </Link>
            <nav className="hidden items-center gap-1 md:flex">
              {nav.map((item) => {
                const Icon = item.icon;
                return (
                  <Button key={item.href} variant="ghost" size="sm" className={navLinkClass(item.href)} asChild>
                    <Link href={item.href}>
                      <Icon className="size-4 shrink-0 opacity-70" />
                      {item.label}
                    </Link>
                  </Button>
                );
              })}
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-sm border border-[#282D37] bg-[#1A1D24] text-[#A1A6B0] hover:text-[#F4F2ED]" aria-label="Notifications">
                  <Bell className="size-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                sideOffset={8}
                className="w-72 rounded-sm border border-[#282D37] bg-[#121418] p-0 text-[#F4F2ED] shadow-xl shadow-black/50"
              >
                <div className="border-b border-[#282D37] px-4 py-3">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F59E0B]">
                    Desk Notifications
                  </p>
                </div>
                <div className="divide-y divide-[#282D37] text-xs">
                  <div className="px-4 py-3">
                    <p className="font-semibold text-[#F4F2ED]">Broadcast desk online</p>
                    <p className="mt-0.5 text-[#A1A6B0]">All outbound sequences are synced.</p>
                  </div>
                  <div className="px-4 py-3">
                    <p className="font-semibold text-[#F4F2ED]">Reports refreshed</p>
                    <p className="mt-0.5 text-[#A1A6B0]">Daily connect metrics are up to date.</p>
                  </div>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative size-9 rounded-full p-0" aria-label="Account menu">
                  <Avatar className="size-8 border border-outline-variant">
                    <AvatarFallback className="bg-surface-container-high text-xs font-semibold text-on-surface">
                      {user?.name?.slice(0, 2).toUpperCase() ?? "AG"}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                sideOffset={8}
                className="w-[min(calc(100vw-2rem),17rem)] overflow-hidden rounded-sm border border-[#2E333D] bg-[#1C1F24] p-0 shadow-xl shadow-black/40"
              >
                <div className="border-b border-[#2E333D] bg-[#16181C] px-4 py-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="size-11 shrink-0 border border-outline-variant/30 shadow-sm">
                      <AvatarFallback className="bg-surface-container-high text-sm font-bold text-primary">
                        {user?.name?.slice(0, 2).toUpperCase() ?? "AG"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold leading-tight text-on-surface">{user?.name ?? "Signed in"}</p>
                      {user?.email ? (
                        <p className="mt-1 truncate text-xs leading-tight text-on-surface-variant" title={user.email}>
                          {user.email}
                        </p>
                      ) : (
                        <p className="mt-1 text-xs text-on-surface-variant/80">CallAgent workspace</p>
                      )}
                    </div>
                  </div>
                </div>
                <div className="p-1.5">
                  <DropdownMenuItem
                    variant="destructive"
                    className="cursor-pointer gap-2 rounded-sm px-3 py-2.5 text-sm font-semibold text-[#FB7185] focus:bg-[#881337]/30"
                    onSelect={(e) => {
                      e.preventDefault();
                      void logout();
                    }}
                  >
                    <LogOut className="size-4 shrink-0" />
                    Log out
                  </DropdownMenuItem>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>
      <main className="mx-auto flex min-h-0 w-full max-w-screen-2xl flex-1 flex-col overflow-hidden px-4 pt-5 pb-10 sm:px-6 sm:pt-7 sm:pb-12">
        <div className="grid min-h-0 min-w-0 flex-1 [grid-template-rows:minmax(0,1fr)]">
          <div className="box-border flex h-full min-h-0 min-w-0 flex-col px-1 pb-2 pt-1 sm:px-2 sm:pb-3 sm:pt-2">{children}</div>
        </div>
      </main>
    </div>
  );
}
