"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { accountAge, locationLabel, transactionLabel } from "@/lib/format";
import { VerifiedBadge } from "@/components/trust/badges";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";

export default function ProfileHubPage() {
  const { currentUser, state, userById } = useStore();
  const myListings = state.products.filter(
    (p) => p.sellerId === currentUser.id,
  );
  const myOrders = state.transactions.filter(
    (t) => t.buyerId === currentUser.id || t.sellerId === currentUser.id,
  );

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={currentUser.avatar}
          alt=""
          className="size-20 rounded-3xl object-cover"
        />
        <div className="flex-1">
          <h1 className="text-2xl font-semibold">{currentUser.name}</h1>
          <p className="text-sm text-muted-foreground">
            {currentUser.township}, {locationLabel(currentUser.city)} ·{" "}
            {accountAge(currentUser.joinedAt)}
          </p>
          <div className="mt-2">
            <VerifiedBadge status={currentUser.verificationStatus} />
          </div>
        </div>
        <Button className="h-10 rounded-full px-4" render={<Link href="/verify" />}>
          Verification
        </Button>
      </header>
      <p className="rounded-2xl bg-white p-4 text-sm leading-relaxed ring-1 ring-border">
        You can buy and sell from one account. This is your home for both roles.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <Link
          href={`/buyers/${currentUser.id}`}
          className="rounded-2xl bg-white p-5 ring-1 ring-border"
        >
          <p className="text-xs font-medium uppercase text-muted-foreground">
            Buyer profile
          </p>
          <p className="mt-1 font-semibold">How sellers see you</p>
        </Link>
        <Link
          href={`/sellers/${currentUser.id}`}
          className="rounded-2xl bg-white p-5 ring-1 ring-border"
        >
          <p className="text-xs font-medium uppercase text-muted-foreground">
            Seller profile
          </p>
          <p className="mt-1 font-semibold">How buyers see you</p>
        </Link>
      </div>
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-semibold">Your listings</h2>
          <Link href="/sell" className="text-sm text-primary">
            Sell an item
          </Link>
        </div>
        {myListings.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            You have not published a listing in this session.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {myListings.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                seller={userById(p.sellerId)}
              />
            ))}
          </div>
        )}
      </section>
      <section>
        <h2 className="mb-3 font-semibold">Orders</h2>
        {myOrders.length === 0 ? (
          <p className="text-sm text-muted-foreground">No orders yet.</p>
        ) : (
          <ul className="divide-y rounded-2xl bg-white ring-1 ring-border">
            {myOrders.map((t) => {
              const product = state.products.find((p) => p.id === t.productId);
              return (
                <li key={t.id}>
                  <Link
                    href={`/transactions/${t.id}`}
                    className="flex items-center justify-between px-4 py-3 text-sm"
                  >
                    <span>{product?.title ?? t.productId}</span>
                    <span className="text-muted-foreground">
                      {transactionLabel(t.status)}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>
      <div className="flex flex-wrap gap-4 text-sm">
        <Link href="/admin" className="text-primary">
          Open moderation dashboard
        </Link>
        <Link href="/report" className="text-primary">
          Report / dispute
        </Link>
      </div>
    </div>
  );
}
