"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { VerifiedBadge } from "@/components/trust/badges";
import { formatMMK } from "@/lib/format";

export default function MessagesPage() {
  const { state, userById, productById, currentUser } = useStore();
  const convos = state.conversations.filter(
    (c) =>
      c.buyerId === currentUser.id || c.sellerId === currentUser.id,
  );

  if (convos.length === 0) {
    return (
      <div className="rounded-3xl bg-white p-10 text-center ring-1 ring-border">
        <h1 className="text-xl font-semibold">Messages</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Start a chat from any listing. Conversations stay tied to that product.
        </p>
        <Link href="/explore" className="mt-4 inline-block text-sm text-primary">
          Find something to ask about
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Messages</h1>
      <ul className="divide-y overflow-hidden rounded-3xl bg-white ring-1 ring-border">
        {convos.map((c) => {
          const product = productById(c.productId);
          const otherId =
            c.buyerId === currentUser.id ? c.sellerId : c.buyerId;
          const other = userById(otherId);
          const last = [...state.messages]
            .filter((m) => m.conversationId === c.id)
            .at(-1);
          return (
            <li key={c.id}>
              <Link
                href={`/messages/${c.id}`}
                className="flex gap-3 px-4 py-3 hover:bg-muted/50"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product?.images[0]}
                  alt=""
                  className="size-14 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate font-medium">{other?.name}</p>
                    {other && (
                      <VerifiedBadge
                        status={other.verificationStatus}
                        trusted={other.trustedSeller}
                      />
                    )}
                  </div>
                  <p className="truncate text-sm text-muted-foreground">
                    {product?.title} · {product ? formatMMK(product.price) : ""}
                  </p>
                  <p className="truncate text-sm">{last?.text}</p>
                </div>
                {c.blocked && (
                  <span className="text-xs text-destructive">Blocked</span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
