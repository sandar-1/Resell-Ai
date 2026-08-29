import { cn } from "@/lib/utils";

export function Logo({
  className,
  imageClassName,
  markOnly,
}: {
  className?: string;
  imageClassName?: string;
  markOnly?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-semibold tracking-tight", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/resell-ai-logo.png"
        alt="ReSell AI"
        className={cn("size-9 shrink-0 object-contain", imageClassName)}
      />
      {!markOnly && (
        <span className="text-[17px]">
          ReSell <span className="text-primary">AI</span>
        </span>
      )}
    </span>
  );
}
