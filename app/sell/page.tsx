"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import {
  CATEGORIES,
  CONDITIONS,
  LOCATIONS,
  conditionLabel,
  formatMMK,
} from "@/lib/format";
import type { CategoryId, LocationId, ProductCondition } from "@/lib/types";
import { NativeButton } from "@/components/ui/native-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const SAMPLE_PHOTOS = [
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1200&q=80",
];

export default function SellPage() {
  const router = useRouter();
  const { addListing, currentUser } = useStore();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState<CategoryId>("electronics");
  const [condition, setCondition] = useState<ProductCondition>("good");
  const [location, setLocation] = useState<LocationId>(currentUser.city);
  const [township, setTownship] = useState(currentUser.township);
  const [description, setDescription] = useState("");
  const [photos, setPhotos] = useState<string[]>([]);
  const [error, setError] = useState("");

  const previewPrice = Number(price) || 0;

  function addSamplePhoto() {
    setPhotos((current) => [
      ...current,
      SAMPLE_PHOTOS[current.length % SAMPLE_PHOTOS.length],
    ]);
  }

  function addUploadedPhoto(file?: File) {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPhotos((current) => [...current, url]);
  }

  function publish(e?: React.FormEvent) {
    e?.preventDefault();
    if (!title.trim() || !Number(price) || !description.trim()) {
      setError("Add a name, price, and description before publishing.");
      return;
    }
    const product = addListing({
      title: title.trim(),
      price: Number(price),
      category,
      condition,
      location,
      township,
      description: description.trim(),
      images: photos.length ? photos : [SAMPLE_PHOTOS[0]],
    });
    router.push(`/products/${product.id}`);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <form className="space-y-4" onSubmit={publish}>
        <div>
          <h1 className="text-2xl font-semibold">Sell an item</h1>
          <p className="text-sm text-muted-foreground">
            Listed from your personal account — not a storefront.
          </p>
        </div>
        <div>
          <p className="text-sm font-medium">Photos</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {photos.map((src) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={src}
                src={src}
                alt=""
                className="size-20 rounded-xl object-cover"
              />
            ))}
            <label className="grid size-20 cursor-pointer place-items-center rounded-xl border border-dashed text-xs">
              Upload
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => addUploadedPhoto(e.target.files?.[0])}
              />
            </label>
            <button
              type="button"
              className="grid size-20 place-items-center rounded-xl bg-muted text-xs"
              onClick={(e) => {
                e.preventDefault();
                addSamplePhoto();
              }}
            >
              Sample
            </button>
          </div>
        </div>
        <label className="block text-sm font-medium">
          Product name
          <Input
            className="mt-1 h-11"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. iPad 9th gen 64GB"
          />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="text-sm font-medium">
            Category
            <select
              className="mt-1 h-11 w-full rounded-xl border px-2 text-sm"
              value={category}
              onChange={(e) => setCategory(e.target.value as CategoryId)}
            >
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium">
            Condition
            <select
              className="mt-1 h-11 w-full rounded-xl border px-2 text-sm"
              value={condition}
              onChange={(e) => setCondition(e.target.value as ProductCondition)}
            >
              {CONDITIONS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="block text-sm font-medium">
          Price (MMK)
          <Input
            className="mt-1 h-11"
            inputMode="numeric"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="150000"
          />
        </label>
        <label className="block text-sm font-medium">
          Description
          <Textarea
            className="mt-1 min-h-28"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Condition details, what is included, how you prefer to hand it over…"
          />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="text-sm font-medium">
            City
            <select
              className="mt-1 h-11 w-full rounded-xl border px-2 text-sm"
              value={location}
              onChange={(e) => setLocation(e.target.value as LocationId)}
            >
              {LOCATIONS.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.label}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium">
            Township
            <Input
              className="mt-1 h-11"
              value={township}
              onChange={(e) => setTownship(e.target.value)}
            />
          </label>
        </div>
        {error && (
          <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-destructive">
            {error}
          </p>
        )}
        <NativeButton type="submit" className="h-12 w-full rounded-full text-base">
          Publish listing
        </NativeButton>
      </form>
      <aside>
        <p className="mb-3 text-sm font-medium text-muted-foreground">Preview</p>
        <div className="overflow-hidden rounded-3xl bg-white ring-1 ring-border">
          <div className="aspect-[4/3] bg-muted">
            {photos[0] ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={photos[0]} alt="" className="size-full object-cover" />
            ) : (
              <div className="grid size-full place-items-center text-sm text-muted-foreground">
                Photos appear here
              </div>
            )}
          </div>
          <div className="space-y-1 p-4">
            <h2 className="font-semibold">{title || "Listing title"}</h2>
            <p className="text-lg font-bold text-primary">
              {previewPrice ? formatMMK(previewPrice) : "— MMK"}
            </p>
            <p className="text-xs text-muted-foreground">
              {conditionLabel(condition)} · {township || "Township"}
            </p>
            <p className="line-clamp-4 text-sm text-stone-600">
              {description || "Your description will show on the product page."}
            </p>
            <p className="pt-2 text-xs">Sold by {currentUser.name}</p>
          </div>
        </div>
      </aside>
    </div>
  );
}
