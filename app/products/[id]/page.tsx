"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { Flag, MapPin, MessageCircle, ShieldCheck, Star, Truck } from "lucide-react";
import { useStore } from "@/lib/store";
import {
  categoryLabel,
  conditionLabel,
  formatMMK,
  locationLabel,
} from "@/lib/format";
import { VerifiedBadge } from "@/components/trust/badges";
import { SafetyNote } from "@/components/trust/safety-note";
import { Button } from "@/components/ui/button";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const {
    productById,
    userById,
    ensureConversation,
    startPurchase,
  } = useStore();
  const product = productById(id);
  const [photo, setPhoto] = useState(0);
  const [notice, setNotice] = useState("");
  const seller = product ? userById(product.sellerId) : undefined;

  if (!product || !seller) {
    return (
      <div className="rounded-2xl bg-white p-10 text-center">
        <p className="font-medium">This listing is no longer available.</p>
        <Link href="/explore" className="mt-3 inline-block text-sm text-primary">
          Back to explore
        </Link>
      </div>
    );
  }

  const listing = product;
  const person = seller;

  function chat() {
    const c = ensureConversation(listing.id);
    router.push(`/messages/${c.id}`);
  }

  function buy(mode: "buy" | "reserve") {
    const tx = startPurchase(listing.id, mode);
    setNotice(
      mode === "reserve"
        ? "Reserved. Choose how you want it delivered."
        : "Buy request created. Choose delivery next.",
    );
    router.push(`/delivery/${tx.id}`);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
      <div>
        <div className="overflow-hidden rounded-3xl bg-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.images[photo] ?? product.images[0]}
            alt={product.title}
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
        {product.images.length > 1 && (
          <div className="mt-3 flex gap-2 overflow-x-auto">
            {product.images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setPhoto(i)}
                className={`h-16 w-20 shrink-0 overflow-hidden rounded-xl ring-2 ${
                  i === photo ? "ring-primary" : "ring-transparent"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" className="size-full object-cover" />
              </button>
            ))}
          </div>
        )}
        <article className="mt-6 space-y-3">
          <h1 className="text-2xl font-semibold tracking-tight">{product.title}</h1>
          <p className="text-2xl font-bold text-primary">{formatMMK(product.price)}</p>
          <div className="flex flex-wrap gap-2 text-sm">
            <span className="rounded-full bg-white px-3 py-1 ring-1 ring-border">
              {conditionLabel(product.condition)}
            </span>
            <span className="rounded-full bg-white px-3 py-1 ring-1 ring-border">
              {categoryLabel(product.category)}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 ring-1 ring-border">
              <MapPin className="size-3.5" />
              {product.township}, {locationLabel(product.location)}
            </span>
          </div>
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-stone-700">
            {product.description}
          </p>
        </article>
      </div>
      <aside className="space-y-4">
        <div className="rounded-3xl bg-white p-5 ring-1 ring-border">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">
            Seller trust
          </p>
          <Link href={`/sellers/${seller.id}`} className="mt-3 flex gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={seller.avatar}
              alt=""
              className="size-14 rounded-2xl object-cover"
            />
            <div>
              <p className="font-semibold">{seller.name}</p>
              <VerifiedBadge
                status={seller.verificationStatus}
                trusted={seller.trustedSeller}
              />
            </div>
          </Link>
          <ul className="mt-4 space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <Star className="size-4 fill-amber-400 text-amber-400" />
              {seller.rating.toFixed(1)} · {seller.positiveReviewPercent}% positive
              reviews
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-primary" />
              {seller.completedTransactions} completed transactions
            </li>
            <li className="text-muted-foreground">
              Replies about {seller.responseRate}% of the time
            </li>
          </ul>
          <p className="mt-3 text-xs text-muted-foreground">
            These labels are community signals in this prototype, not a legal
            guarantee.
          </p>
        </div>
        <div className="space-y-2 rounded-3xl bg-white p-5 ring-1 ring-border">
          {notice && <p className="text-sm text-primary">{notice}</p>}
          <Button className="h-11 w-full rounded-full" onClick={() => buy("buy")}>
            Buy
          </Button>
          <Button
            variant="secondary"
            className="h-11 w-full rounded-full"
            onClick={() => buy("reserve")}
          >
            Reserve
          </Button>
          <Button
            variant="outline"
            className="h-11 w-full rounded-full"
            onClick={chat}
          >
            <MessageCircle className="size-4" />
            Chat with {person.name}
          </Button>
          <div className="flex items-start gap-2 pt-2 text-sm text-muted-foreground">
            <Truck className="mt-0.5 size-4" />
            {product.deliveryAvailable
              ? "Courier delivery available"
              : "Pickup or meetup only"}
            {product.meetupAvailable ? " · Public meetup OK" : ""}
          </div>
          <SafetyNote />
          <Button
            variant="ghost"
            className="w-full text-destructive"
            render={<Link href={`/report?listing=${product.id}`} />}
          >
            <Flag className="size-4" />
            Report listing
          </Button>
        </div>
      </aside>
    </div>
  );
}
