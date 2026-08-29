"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Star } from "lucide-react";
import { useStore } from "@/lib/store";
import { accountAge, locationLabel } from "@/lib/format";
import { VerifiedBadge } from "@/components/trust/badges";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";

export default function SellerProfilePage() {
  const { id } = useParams<{ id: string }>();
  const { userById, state, toggleFollow } = useStore();
  const seller = userById(id);
  if (!seller) return <p>Seller not found.</p>;

  const listings = state.products.filter((p) => p.sellerId === seller.id && !p.sold);
  const sold = state.products.filter((p) => p.sellerId === seller.id && p.sold);
  const following = state.followedSellerIds.includes(seller.id);

  return (
    <div className="space-y-8">
      <header className="overflow-hidden rounded-3xl bg-white ring-1 ring-border">
        <div className="h-28 bg-[linear-gradient(90deg,#134e4a,#0f766e,#d4a017)]" />
        <div className="px-5 pb-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={seller.avatar}
            alt=""
            className="-mt-10 size-20 rounded-3xl object-cover ring-4 ring-white"
          />
          <div className="mt-3 flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-2xl font-semibold">{seller.name}</h1>
              <p className="text-sm text-muted-foreground">
                {seller.township}, {locationLabel(seller.city)}
              </p>
              <div className="mt-2">
                <VerifiedBadge
                  status={seller.verificationStatus}
                  trusted={seller.trustedSeller}
                />
              </div>
            </div>
            <Button
              variant={following ? "secondary" : "default"}
              className="h-10 rounded-full px-4"
              onClick={() => toggleFollow(seller.id)}
            >
              {following ? "Following" : "Follow"}
            </Button>
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-stone-700">
            {seller.bio}
          </p>
        </div>
      </header>
      <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { k: "Rating", v: seller.rating.toFixed(1) },
          { k: "Positive reviews", v: `${seller.positiveReviewPercent}%` },
          { k: "Completed deals", v: `${seller.completedTransactions}` },
          { k: "Response rate", v: `${seller.responseRate}%` },
        ].map((s) => (
          <div key={s.k} className="rounded-2xl bg-white p-4 ring-1 ring-border">
            <p className="text-xl font-semibold">{s.v}</p>
            <p className="text-xs text-muted-foreground">{s.k}</p>
          </div>
        ))}
      </section>
      <section className="rounded-3xl bg-emerald-50 p-5 ring-1 ring-emerald-100">
        <h2 className="font-semibold">Trust indicators</h2>
        <ul className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
          {seller.trustNotes.map((n) => (
            <li key={n}>• {n}</li>
          ))}
          <li>• {accountAge(seller.joinedAt)}</li>
          <li>• {seller.followerCount} followers</li>
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          Identity documents stay private. We never show NRC or ID numbers on
          profiles.
        </p>
      </section>
      <section>
        <h2 className="mb-3 text-lg font-semibold">Reviews</h2>
        <div className="space-y-3">
          {seller.reviews.map((r) => {
            const from = userById(r.fromUserId);
            return (
              <article
                key={r.id}
                className="rounded-2xl bg-white p-4 ring-1 ring-border"
              >
                <div className="flex items-center gap-2">
                  <p className="font-medium">{from?.name ?? "Member"}</p>
                  <span className="inline-flex items-center gap-1 text-xs">
                    <Star className="size-3 fill-amber-400 text-amber-400" />
                    {r.rating}
                  </span>
                </div>
                <p className="mt-1 text-sm text-stone-700">{r.text}</p>
                <p className="mt-1 text-xs text-muted-foreground">{r.date}</p>
              </article>
            );
          })}
        </div>
      </section>
      <section>
        <h2 className="mb-3 text-lg font-semibold">Active listings</h2>
        {listings.length === 0 ? (
          <p className="text-sm text-muted-foreground">No active listings.</p>
        ) : (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {listings.map((p) => (
              <ProductCard key={p.id} product={p} seller={seller} />
            ))}
          </div>
        )}
      </section>
      {sold.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg font-semibold">Sold</h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {sold.map((p) => (
              <ProductCard key={p.id} product={p} seller={seller} />
            ))}
          </div>
        </section>
      )}
      <Link href={`/report?user=${seller.id}`} className="text-sm text-destructive">
        Report this person
      </Link>
    </div>
  );
}
