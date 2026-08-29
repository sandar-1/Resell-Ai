"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Flag } from "lucide-react";
import { useStore } from "@/lib/store";
import { formatMMK } from "@/lib/format";
import { VerifiedBadge } from "@/components/trust/badges";
import { SafetyNote } from "@/components/trust/safety-note";
import { NativeButton } from "@/components/ui/native-button";
import { ActionLink } from "@/components/ui/action-link";
import { Input } from "@/components/ui/input";

const POOL = [
  "Does Face ID work?",
  "Can you show the box?",
  "Is the price firm?",
  "Yangon meetup possible?",
  "Reserve for me please",
  "Battery health?",
];

export default function LiveRoomPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { state, userById, productById, toggleFollow, startPurchase } =
    useStore();
  const session = state.liveSessions.find((s) => s.id === id);
  const [comments, setComments] = useState(
    POOL.slice(0, 3).map((text, i) => ({ id: `c${i}`, text })),
  );
  const [draft, setDraft] = useState("");
  const [viewers, setViewers] = useState(session?.viewers ?? 0);

  useEffect(() => {
    if (!session) return;
    const t = setInterval(() => {
      setComments((c) => [
        ...c.slice(-12),
        {
          id: Math.random().toString(36).slice(2),
          text: POOL[Math.floor(Math.random() * POOL.length)],
        },
      ]);
      setViewers((v) => v + (Math.random() > 0.5 ? 1 : -1));
    }, 3500);
    return () => clearInterval(t);
  }, [session]);

  if (!session) return <p>Live room ended.</p>;
  const seller = userById(session.sellerId);
  const product = productById(session.productId);
  const following = state.followedSellerIds.includes(session.sellerId);

  function send() {
    if (!draft.trim()) return;
    setComments((c) => [...c, { id: Math.random().toString(36).slice(2), text: draft.trim() }]);
    setDraft("");
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="overflow-hidden rounded-3xl bg-black text-white">
        <div className="relative aspect-[9/14] max-h-[70vh] w-full sm:aspect-video sm:max-h-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={session.thumbnail}
            alt=""
            className="size-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
          <div className="absolute left-3 top-3 flex items-center gap-2">
            <span className="rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold">
              LIVE
            </span>
            <span className="rounded-full bg-black/50 px-2 py-0.5 text-xs">
              {Math.max(viewers, 12)} watching
            </span>
          </div>
          {seller && (
            <div className="absolute left-3 top-12 flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={seller.avatar} alt="" className="size-9 rounded-full object-cover" />
              <div>
                <p className="text-sm font-semibold">{seller.name}</p>
                <VerifiedBadge
                  status={seller.verificationStatus}
                  trusted={seller.trustedSeller}
                />
              </div>
              <NativeButton
                size="sm"
                className="ml-2 h-8 rounded-full"
                variant={following ? "secondary" : "default"}
                onClick={() => toggleFollow(seller.id)}
              >
                {following ? "Following" : "Follow"}
              </NativeButton>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 max-h-48 space-y-1 overflow-hidden p-3 text-sm">
            {comments.slice(-6).map((c) => (
              <p key={c.id} className="rounded-full bg-black/40 px-2 py-1">
                {c.text}
              </p>
            ))}
          </div>
        </div>
      </div>
      <aside className="space-y-4">
        <SafetyNote />
        {product && (
          <div className="rounded-3xl bg-white p-4 ring-1 ring-border">
            <p className="text-xs font-semibold uppercase text-muted-foreground">
              On screen now
            </p>
            <Link href={`/products/${product.id}`} className="mt-2 flex gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.images[0]}
                alt=""
                className="size-20 rounded-2xl object-cover"
              />
              <div>
                <p className="font-semibold">{product.title}</p>
                <p className="text-lg font-bold text-primary">
                  {formatMMK(product.price)}
                </p>
              </div>
            </Link>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <NativeButton
                className="h-10 rounded-full"
                onClick={() => {
                  const transaction = startPurchase(product.id, "buy");
                  router.push(`/delivery/${transaction.id}`);
                }}
              >
                Buy
              </NativeButton>
              <NativeButton
                variant="secondary"
                className="h-10 rounded-full"
                onClick={() => {
                  const transaction = startPurchase(product.id, "reserve");
                  router.push(`/delivery/${transaction.id}`);
                }}
              >
                Reserve
              </NativeButton>
            </div>
          </div>
        )}
        <div className="flex gap-2">
          <Input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Say something…"
            className="h-11 rounded-full"
            onKeyDown={(e) => e.key === "Enter" && send()}
          />
          <NativeButton className="h-11 rounded-full px-4" onClick={send}>
            Send
          </NativeButton>
        </div>
        <ActionLink
          href={`/report?user=${session.sellerId}`}
          variant="ghost"
          className="text-destructive"
        >
          <Flag className="size-4" />
          Report live
        </ActionLink>
      </aside>
    </div>
  );
}
