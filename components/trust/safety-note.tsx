import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export function SafetyNote({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "flex gap-2 rounded-2xl bg-amber-50 px-3 py-2.5 text-xs leading-relaxed text-amber-950 ring-1 ring-amber-200",
        className,
      )}
    >
      <ShieldCheck className="mt-0.5 size-4 shrink-0 text-amber-700" />
      Never share sensitive personal information or make unsafe payments.
    </p>
  );
}
