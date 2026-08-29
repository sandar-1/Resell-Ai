"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useStore } from "@/lib/store";
import {
  CATEGORIES,
  CONDITIONS,
  LOCATIONS,
  categoryLabel,
} from "@/lib/format";
import { ProductCard } from "@/components/product/product-card";
import type { CategoryId, LocationId, ProductCondition } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ExplorePage() {
  const params = useSearchParams();
  const { state, userById } = useStore();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [category, setCategory] = useState<CategoryId | "all">(
    (params.get("category") as CategoryId) || "all",
  );
  const [location, setLocation] = useState<LocationId | "all">("all");
  const [condition, setCondition] = useState<ProductCondition | "all">("all");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState(params.get("sort") ?? "newest");

  const results = useMemo(() => {
    let list = state.products.filter((p) => !p.sold);
    const query = q.trim().toLowerCase();
    if (query) {
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query),
      );
    }
    if (category !== "all") list = list.filter((p) => p.category === category);
    if (location !== "all") list = list.filter((p) => p.location === location);
    if (condition !== "all") list = list.filter((p) => p.condition === condition);
    if (verifiedOnly) {
      list = list.filter((p) => userById(p.sellerId)?.identityVerified);
    }
    const min = minPrice ? Number(minPrice) : 0;
    const max = maxPrice ? Number(maxPrice) : Infinity;
    list = list.filter((p) => p.price >= min && p.price <= max);
    list = [...list].sort((a, b) => {
      if (sort === "price_asc") return a.price - b.price;
      if (sort === "price_desc") return b.price - a.price;
      if (sort === "featured") return Number(b.featured) - Number(a.featured);
      return +new Date(b.createdAt) - +new Date(a.createdAt);
    });
    return list;
  }, [
    state.products,
    q,
    category,
    location,
    condition,
    verifiedOnly,
    minPrice,
    maxPrice,
    sort,
    userById,
  ]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Explore</h1>
        <p className="text-sm text-muted-foreground">
          Browse listings from people across Myanmar. Filters stay on this page.
        </p>
      </div>
      <Input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search listings"
        className="h-11 rounded-full bg-white px-4"
      />
      <div className="flex gap-2 overflow-x-auto pb-1">
        <Chip active={category === "all"} onClick={() => setCategory("all")}>
          All
        </Chip>
        {CATEGORIES.map((c) => (
          <Chip
            key={c.id}
            active={category === c.id}
            onClick={() => setCategory(c.id)}
          >
            {c.label}
          </Chip>
        ))}
      </div>
      <div className="grid gap-3 rounded-2xl bg-white p-4 ring-1 ring-border sm:grid-cols-2 lg:grid-cols-4">
        <label className="text-xs font-medium text-muted-foreground">
          Location
          <select
            className="mt-1 h-10 w-full rounded-xl border bg-background px-2 text-sm text-foreground"
            value={location}
            onChange={(e) => setLocation(e.target.value as LocationId | "all")}
          >
            <option value="all">Anywhere</option>
            {LOCATIONS.map((l) => (
              <option key={l.id} value={l.id}>
                {l.label}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs font-medium text-muted-foreground">
          Condition
          <select
            className="mt-1 h-10 w-full rounded-xl border bg-background px-2 text-sm text-foreground"
            value={condition}
            onChange={(e) =>
              setCondition(e.target.value as ProductCondition | "all")
            }
          >
            <option value="all">Any</option>
            {CONDITIONS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs font-medium text-muted-foreground">
          Min price (MMK)
          <Input
            inputMode="numeric"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="mt-1 h-10"
          />
        </label>
        <label className="text-xs font-medium text-muted-foreground">
          Max price (MMK)
          <Input
            inputMode="numeric"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="mt-1 h-10"
          />
        </label>
        <label className="flex items-center gap-2 text-sm sm:col-span-2">
          <input
            type="checkbox"
            checked={verifiedOnly}
            onChange={(e) => setVerifiedOnly(e.target.checked)}
          />
          Verified sellers only
        </label>
        <label className="text-xs font-medium text-muted-foreground">
          Sort
          <select
            className="mt-1 h-10 w-full rounded-xl border bg-background px-2 text-sm text-foreground"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="newest">Newest</option>
            <option value="featured">Featured</option>
            <option value="price_asc">Price: low to high</option>
            <option value="price_desc">Price: high to low</option>
          </select>
        </label>
      </div>
      <p className="text-sm text-muted-foreground">
        {results.length} listing{results.length === 1 ? "" : "s"}
        {category !== "all" ? ` in ${categoryLabel(category)}` : ""}
      </p>
      {results.length === 0 ? (
        <div className="rounded-2xl bg-white p-10 text-center ring-1 ring-border">
          <p className="font-medium">No listings match those filters.</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try clearing the price range or choosing another city.
          </p>
          <Button
            className="mt-4 h-10 px-4"
            onClick={() => {
              setQ("");
              setCategory("all");
              setLocation("all");
              setCondition("all");
              setVerifiedOnly(false);
              setMinPrice("");
              setMaxPrice("");
            }}
          >
            Reset filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {results.map((p) => (
            <ProductCard key={p.id} product={p} seller={userById(p.sellerId)} />
          ))}
        </div>
      )}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 rounded-full px-3 py-1.5 text-sm font-medium ring-1 ${
        active
          ? "bg-primary text-primary-foreground ring-primary"
          : "bg-white text-foreground ring-border"
      }`}
    >
      {children}
    </button>
  );
}
