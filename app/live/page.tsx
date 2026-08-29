"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { formatMMK } from "@/lib/format";
import { VerifiedBadge } from "@/components/trust/badges";

export default function LiveIndexPage() {
  const { state, userById, productById } = useStore();

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold">Live selling</h1>
        <p className="text-sm text-muted-foreground">
          Simulated rooms — no real video in this stage. Tap a room to watch
          comments and reserve the item on show.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {state.liveSessions.map((s) => {
          const seller = userById(s.sellerId);
          const product = productById(s.productId);
          return (
            <Link
              key={s.id}
              href={`/live/${s.id}`}
              className="overflow-hidden rounded-3xl bg-white ring-1 ring-border"
            >
              <div className="relative aspect-video">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.thumbnail} alt="" className="size-full object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold text-white">
                  LIVE
                </span>
              </div>
              <div className="space-y-1 p-4">
                <p className="font-semibold">{s.title}</p>
                <div className="flex items-center gap-2 text-sm">
                  <span>{seller?.name}</span>
                  {seller && (
                    <VerifiedBadge
                      status={seller.verificationStatus}
                      trusted={seller.trustedSeller}
                    />
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  {s.viewers} watching
                  {product ? ` · ${formatMMK(product.price)}` : ""}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
