"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import {
  BadgeCheck,
  MapPin,
  Radio,
  Search,
  Shield,
  Sparkles,
  Truck,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { CATEGORIES, formatMMK, locationLabel } from "@/lib/format";
import { ProductCard } from "@/components/product/product-card";
import { VerifiedBadge } from "@/components/trust/badges";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { ActionLink } from "@/components/ui/action-link";

export default function HomePage() {
  const router = useRouter();
  const { state, userById } = useStore();
  const [q, setQ] = useState("");

  const featured = state.products.filter((p) => p.featured && !p.sold);
  const recent = [...state.products]
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    .slice(0, 8);
  const nearby = state.products.filter((p) => p.nearby && !p.sold).slice(0, 8);
  const trusted = state.users.filter((u) => u.trustedSeller);

  function onSearch(e: FormEvent) {
    e.preventDefault();
    router.push(`/explore?q=${encodeURIComponent(q)}`);
  }

  const live = state.liveSessions;

  const stats = useMemo(
    () => [
      { label: "Active listings", value: `${state.products.length}` },
      { label: "Verified people", value: "6 in this demo" },
      { label: "Cities", value: "Yangon to Taunggyi" },
    ],
    [state.products.length],
  );

  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#0f3d38_0%,#1c6b5a_48%,#c4a35a_140%)] px-6 py-10 text-white sm:px-10 sm:py-14">
        <div className="absolute -right-10 -top-10 size-56 rounded-full bg-white/10 blur-2xl" />
        <Link
          href="/"
          aria-label="ReSell AI home"
          className="relative mb-5 flex w-fit rounded-2xl bg-white/95 px-3 py-2 text-emerald-950 shadow-sm"
        >
          <Logo imageClassName="size-14" />
        </Link>
        <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium">
          <Sparkles className="size-3.5" />
          Individual to individual · Myanmar
        </p>
        <h1 className="max-w-xl text-3xl font-semibold tracking-tight sm:text-5xl">
          Second-hand that feels safe to try.
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
          ReSell AI helps buyers and sellers in Myanmar check who they are
          dealing with, inspect condition clearly, and keep chat and delivery
          in one calm place.
        </p>
        <form onSubmit={onSearch} className="relative mt-7 max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-stone-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search iPhone, Wave, teak table…"
            className="h-12 w-full rounded-full bg-white pl-12 pr-28 text-sm text-stone-900 outline-none"
          />
          <Button
            type="submit"
            className="absolute right-1.5 top-1.5 h-9 rounded-full px-4"
          >
            Search
          </Button>
        </form>
        <div className="mt-8 grid grid-cols-3 gap-3 text-xs sm:max-w-md">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl bg-white/10 px-3 py-3">
              <p className="text-lg font-semibold">{s.value}</p>
              <p className="text-white/70">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-lg font-semibold">Categories</h2>
          <Link href="/explore" className="text-sm text-primary">
            See all
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.id}
              href={`/explore?category=${c.id}`}
              className="rounded-2xl bg-white p-4 ring-1 ring-border transition hover:shadow-md"
            >
              <p className="font-semibold">{c.label}</p>
              <p className="mt-1 text-xs text-muted-foreground">{c.hint}</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-lg font-semibold">Featured</h2>
          <Link href="/explore?sort=featured" className="text-sm text-primary">
            Browse
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} seller={userById(p.sellerId)} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-lg font-semibold">Recently listed</h2>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {recent.map((p) => (
            <ProductCard key={p.id} product={p} seller={userById(p.sellerId)} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center gap-2">
          <MapPin className="size-5 text-primary" />
          <h2 className="text-lg font-semibold">Nearby in Yangon</h2>
        </div>
        <p className="mb-4 text-sm text-muted-foreground">
          Based on Su Myat’s home city in this prototype.
        </p>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {nearby.map((p) => (
            <ProductCard key={p.id} product={p} seller={userById(p.sellerId)} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center gap-2">
          <Radio className="size-5 text-red-500" />
          <h2 className="text-lg font-semibold">Live selling</h2>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {live.map((session) => {
            const seller = userById(session.sellerId);
            const product = state.products.find((p) => p.id === session.productId);
            return (
              <Link
                key={session.id}
                href={`/live/${session.id}`}
                className="group overflow-hidden rounded-2xl bg-white ring-1 ring-border"
              >
                <div className="relative aspect-video">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={session.thumbnail}
                    alt=""
                    className="size-full object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-red-600 px-2 py-0.5 text-[11px] font-bold tracking-wide text-white">
                    LIVE
                  </span>
                  <span className="absolute right-3 top-3 rounded-full bg-black/60 px-2 py-0.5 text-[11px] text-white">
                    {session.viewers} watching
                  </span>
                </div>
                <div className="space-y-1 p-3">
                  <p className="font-semibold">{session.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {seller?.name} · {product ? formatMMK(product.price) : ""}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold">Trusted sellers</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {trusted.map((s) => (
            <Link
              key={s.id}
              href={`/sellers/${s.id}`}
              className="flex gap-3 rounded-2xl bg-white p-4 ring-1 ring-border"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.avatar}
                alt=""
                className="size-14 rounded-2xl object-cover"
              />
              <div className="min-w-0">
                <p className="font-semibold">{s.name}</p>
                <VerifiedBadge status={s.verificationStatus} trusted />
                <p className="mt-1 text-xs text-muted-foreground">
                  {s.positiveReviewPercent}% positive · {s.completedTransactions}{" "}
                  deals · {locationLabel(s.city)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-4 rounded-[2rem] bg-white p-6 ring-1 ring-border md:grid-cols-3 md:p-8">
        <h2 className="md:col-span-3 text-lg font-semibold">How ReSell works</h2>
        {[
          {
            icon: BadgeCheck,
            title: "Meet a real person",
            text: "Each account is an individual. Check verification, ratings, and completed deals before you chat.",
          },
          {
            icon: Shield,
            title: "Inspect with confidence",
            text: "Photos, condition labels, live walkthroughs, and questions stay attached to the listing.",
          },
          {
            icon: Truck,
            title: "Agree on a safe handoff",
            text: "Reserve, pick a courier or a public meetup, then track the order until both sides confirm.",
          },
        ].map((step) => (
          <div key={step.title} className="rounded-2xl bg-muted/60 p-5">
            <step.icon className="mb-3 size-6 text-primary" />
            <h3 className="font-semibold">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {step.text}
            </p>
          </div>
        ))}
      </section>

      <section className="rounded-[2rem] bg-emerald-950 px-6 py-8 text-emerald-50 sm:px-10">
        <h2 className="text-xl font-semibold">Safety is the product</h2>
        <ul className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <li>Verified badges are about identity checks, not a legal guarantee.</li>
          <li>Never send NRC numbers, OTPs, or bank PINs in chat.</li>
          <li>Prefer public meetups or named couriers with tracking.</li>
          <li>Report scams, fake listings, or harassment in two taps.</li>
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <ActionLink href="/verify" className="h-10 rounded-full px-4">
            See verification
          </ActionLink>
          <ActionLink
            href="/report"
            variant="outline"
            className="h-10 rounded-full border-white/30 bg-transparent px-4 text-white hover:bg-white/10"
          >
            Report a problem
          </ActionLink>
        </div>
      </section>
    </div>
  );
}
