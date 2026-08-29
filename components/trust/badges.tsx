import { BadgeCheck, ShieldAlert, ShieldQuestion } from "lucide-react";
import { cn } from "@/lib/utils";
import type { VerificationStatus } from "@/lib/types";
import { verificationLabel } from "@/lib/format";

export function VerifiedBadge({
  status,
  trusted,
  className,
}: {
  status: VerificationStatus;
  trusted?: boolean;
  className?: string;
}) {
  if (status === "verified") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-800 ring-1 ring-emerald-200",
          className,
        )}
      >
        <BadgeCheck className="size-3.5" />
        {trusted ? "Trusted seller" : "Identity verified"}
      </span>
    );
  }
  if (status === "pending") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800 ring-1 ring-amber-200",
          className,
        )}
      >
        <ShieldQuestion className="size-3.5" />
        {verificationLabel(status)}
      </span>
    );
  }
  if (status === "failed") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-xs font-medium text-red-800 ring-1 ring-red-200",
          className,
        )}
      >
        <ShieldAlert className="size-3.5" />
        {verificationLabel(status)}
      </span>
    );
  }
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-600 ring-1 ring-stone-200",
        className,
      )}
    >
      Not verified
    </span>
  );
}

export function ConditionChip({ label }: { label: string }) {
  return (
    <span className="rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-medium text-stone-700 ring-1 ring-stone-200 backdrop-blur">
      {label}
    </span>
  );
}
