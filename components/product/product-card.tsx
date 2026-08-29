import Link from "next/link";
import { MapPin, Star } from "lucide-react";
import type { Product, User } from "@/lib/types";
import { conditionLabel, formatMMK, locationLabel } from "@/lib/format";
import { VerifiedBadge } from "@/components/trust/badges";
import { cn } from "@/lib/utils";

export function ProductCard({
  product,
  seller,
  className,
}: {
  product: Product;
  seller?: User;
  className?: string;
}) {
  return (
    <Link
      href={`/products/${product.id}`}
      className={cn(
        "group overflow-hidden rounded-2xl bg-card ring-1 ring-border transition hover:-translate-y-0.5 hover:shadow-lg",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.images[0]}
          alt={product.title}
          className="size-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-medium text-stone-700 shadow-sm">
          {conditionLabel(product.condition)}
        </span>
      </div>
      <div className="space-y-1.5 p-3">
        <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-foreground">
          {product.title}
        </h3>
        <p className="text-base font-bold text-primary">{formatMMK(product.price)}</p>
        <p className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="size-3.5" />
          {product.township}, {locationLabel(product.location)}
        </p>
        {seller && (
          <div className="flex items-center gap-2 pt-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={seller.avatar}
              alt=""
              className="size-6 rounded-full object-cover"
            />
            <span className="truncate text-xs font-medium">{seller.name}</span>
            <VerifiedBadge
              status={seller.verificationStatus}
              trusted={seller.trustedSeller}
              className="ml-auto shrink-0"
            />
          </div>
        )}
        {seller && (
          <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
            <Star className="size-3 fill-amber-400 text-amber-400" />
            {seller.rating.toFixed(1)} · {seller.completedTransactions} deals
          </p>
        )}
      </div>
    </Link>
  );
}
