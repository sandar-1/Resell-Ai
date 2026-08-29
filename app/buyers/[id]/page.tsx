"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Star } from "lucide-react";
import { useStore } from "@/lib/store";
import { accountAge, locationLabel } from "@/lib/format";
import { VerifiedBadge } from "@/components/trust/badges";

export default function BuyerProfilePage() {
  const { id } = useParams<{ id: string }>();
  const { userById, state } = useStore();
  const buyer = userById(id);
  if (!buyer) return <p>Buyer not found.</p>;

  const purchases = state.transactions.filter((t) => t.buyerId === buyer.id);

  return (
    <div className="space-y-6">
      <header className="flex gap-4 rounded-3xl bg-white p-5 ring-1 ring-border">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={buyer.avatar}
          alt=""
          className="size-20 rounded-3xl object-cover"
        />
        <div>
          <h1 className="text-2xl font-semibold">{buyer.name}</h1>
          <p className="text-sm text-muted-foreground">
            Buyer in {buyer.township}, {locationLabel(buyer.city)}
          </p>
          <div className="mt-2">
            <VerifiedBadge status={buyer.verificationStatus} />
          </div>
        </div>
      </header>
      <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { k: "Rating as buyer", v: buyer.rating.toFixed(1) },
          { k: "Completed deals", v: `${buyer.completedTransactions}` },
          { k: "Account age", v: accountAge(buyer.joinedAt) },
          { k: "Positive reviews", v: `${buyer.positiveReviewPercent}%` },
        ].map((s) => (
          <div key={s.k} className="rounded-2xl bg-white p-4 ring-1 ring-border">
            <p className="font-semibold leading-snug">{s.v}</p>
            <p className="text-xs text-muted-foreground">{s.k}</p>
          </div>
        ))}
      </section>
      <section className="rounded-3xl bg-emerald-50 p-5 ring-1 ring-emerald-100">
        <h2 className="font-semibold">Trust indicators</h2>
        <ul className="mt-2 space-y-1 text-sm">
          {buyer.trustNotes.map((n) => (
            <li key={n}>• {n}</li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          Private ID details are never shown on buyer profiles.
        </p>
      </section>
      <section>
        <h2 className="mb-3 font-semibold">Reviews</h2>
        <div className="space-y-3">
          {buyer.reviews.map((r) => (
            <article
              key={r.id}
              className="rounded-2xl bg-white p-4 ring-1 ring-border"
            >
              <p className="inline-flex items-center gap-1 text-sm font-medium">
                <Star className="size-3.5 fill-amber-400 text-amber-400" />
                {r.rating} · as {r.as}
              </p>
              <p className="mt-1 text-sm">{r.text}</p>
            </article>
          ))}
        </div>
      </section>
      {purchases.length > 0 && (
        <section>
          <h2 className="mb-3 font-semibold">Recent orders (demo)</h2>
          <ul className="space-y-2 text-sm">
            {purchases.map((t) => (
              <li key={t.id}>
                <Link href={`/transactions/${t.id}`} className="text-primary">
                  {t.id} · {t.status}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
