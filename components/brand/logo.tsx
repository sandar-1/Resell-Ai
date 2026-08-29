import { cn } from "@/lib/utils";

export function Logo({ className, markOnly }: { className?: string; markOnly?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-semibold tracking-tight", className)}>
      <span className="grid size-8 place-items-center rounded-xl bg-primary text-[13px] font-bold text-primary-foreground shadow-sm">
        R
      </span>
      {!markOnly && (
        <span className="text-[17px]">
          ReSell <span className="text-primary">AI</span>
        </span>
      )}
    </span>
  );
}
