import { formatMMK, conditionLabel, locationLabel, categoryLabel } from "@/lib/format";
import type { CategoryId, LocationId, ProductCondition } from "@/lib/types";

const SAMPLE =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80";

export default async function PostedListingPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const first = (key: string) => {
    const v = sp[key];
    return Array.isArray(v) ? v[0] : v ?? "";
  };
  const title = first("title") || "Untitled listing";
  const price = Number(first("price") || 0);
  const description = first("description") || "No description provided.";
  const category = (first("category") || "electronics") as CategoryId;
  const condition = (first("condition") || "good") as ProductCondition;
  const location = (first("location") || "yangon") as LocationId;
  const township = first("township") || "Township";
  const sample = first("sample");

  return (
    <article className="mx-auto max-w-xl space-y-4">
      <p className="text-xs font-semibold uppercase text-primary">Listing published (prototype)</p>
      <div className="overflow-hidden rounded-3xl bg-white ring-1 ring-border">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={SAMPLE} alt="" className="aspect-[4/3] w-full object-cover" />
        <div className="space-y-2 p-5">
          <h1 className="text-2xl font-semibold">{title}</h1>
          <p className="text-xl font-bold text-primary">
            {price ? formatMMK(price) : "Price on request"}
          </p>
          <p className="text-sm text-muted-foreground">
            {conditionLabel(condition)} · {categoryLabel(category)} · {township},{" "}
            {locationLabel(location)}
          </p>
          <p className="text-sm leading-relaxed">{description}</p>
          {sample ? (
            <p className="text-xs text-muted-foreground">Includes the sample product photo.</p>
          ) : null}
        </div>
      </div>
    </article>
  );
}
