"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Compass,
  Home,
  MessageCircle,
  Radio,
  Search,
  Store,
  UserRound,
} from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/store";

const links = [
  { href: "/", label: "Home", icon: Home },
  { href: "/explore", label: "Explore", icon: Compass },
  { href: "/sell", label: "Sell", icon: Store },
  { href: "/live", label: "Live", icon: Radio },
  { href: "/messages", label: "Messages", icon: MessageCircle },
  { href: "/profile", label: "Profile", icon: UserRound },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { currentUser, state } = useStore();
  const unreadHint = state.conversations.filter((c) => !c.blocked).length;

  return (
    <div className="flex min-h-full flex-col bg-background">
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4">
          <Link href="/" className="shrink-0">
            <Logo />
          </Link>
          <form action="/explore" className="hidden flex-1 sm:block">
            <label className="relative block">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                name="q"
                placeholder="Search phones, bikes, home…"
                className="h-10 w-full rounded-full border border-border bg-white pl-10 pr-4 text-sm outline-none ring-ring/30 placeholder:text-muted-foreground focus:ring-3"
              />
            </label>
          </form>
          <nav className="ml-auto hidden items-center gap-1 lg:flex">
            {links.map((l) => {
              const active =
                l.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-sm font-medium transition",
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>
          <Link href="/profile" className="ml-auto flex items-center gap-2 lg:ml-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentUser.avatar}
              alt=""
              className="size-9 rounded-full object-cover ring-2 ring-white"
            />
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-24 pt-5 lg:pb-10">
        {children}
      </main>
      <footer className="hidden border-t border-border bg-white py-8 lg:block">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 text-sm text-muted-foreground">
          <Logo />
          <p>A trusted marketplace prototype for Myanmar. Mock data only.</p>
          <div className="flex gap-4">
            <Link href="/verify" className="hover:text-foreground">
              Verification
            </Link>
            <Link href="/admin" className="hover:text-foreground">
              Admin
            </Link>
            <Link href="/report" className="hover:text-foreground">
              Report
            </Link>
          </div>
        </div>
      </footer>
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-2 py-1.5 backdrop-blur lg:hidden">
        <ul className="flex items-center justify-around">
          {links.map((l) => {
            const Icon = l.icon;
            const active =
              l.href === "/"
                ? pathname === "/"
                : pathname.startsWith(l.href);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={cn(
                    "flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] font-medium",
                    active ? "text-primary" : "text-muted-foreground",
                  )}
                >
                  <span className="relative">
                    <Icon className="size-5" />
                    {l.href === "/messages" && unreadHint > 0 && (
                      <span className="absolute -right-1.5 -top-1 size-1.5 rounded-full bg-primary" />
                    )}
                  </span>
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
