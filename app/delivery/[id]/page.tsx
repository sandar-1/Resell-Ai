"use client";

import { useParams } from "next/navigation";
import { Star } from "lucide-react";
import { useStore } from "@/lib/store";
import { formatMMK, transactionLabel } from "@/lib/format";
import { NativeButton } from "@/components/ui/native-button";

export default function DeliveryPage() {
  const { id } = useParams<{ id: string }>();
  const { state, productById } = useStore();
  const tx = state.transactions.find((t) => t.id === id);

  if (!tx) {
    return <p>Order not found. Start from a product page.</p>;
  }

  const product = productById(tx.productId);

  return (
    <form
      action={`/transactions/${tx.id}`}
      method="get"
      className="mx-auto max-w-xl space-y-5"
    >
      <div>
        <h1 className="text-2xl font-semibold">Choose delivery</h1>
        <p className="text-sm text-muted-foreground">
          Fictional providers for this prototype. No courier API is connected.
        </p>
      </div>
      {product && (
        <p className="rounded-2xl bg-white p-4 text-sm ring-1 ring-border">
          {product.title} · {formatMMK(product.price)} · currently{" "}
          {transactionLabel(tx.status)}
        </p>
      )}
      <div className="space-y-3">
        {state.deliveryProviders.map((d, index) => (
          <label
            key={d.id}
            className="block cursor-pointer rounded-3xl bg-white p-4 ring-2 ring-border has-[:checked]:ring-primary"
          >
            <div className="flex items-start gap-3">
              <input
                type="radio"
                name="delivery"
                value={d.id}
                defaultChecked={index === 0 || tx.deliveryProviderId === d.id}
                className="mt-1"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold">{d.name}</p>
                  <p className="font-medium text-primary">
                    {d.fee === 0 ? "Free" : formatMMK(d.fee)}
                  </p>
                </div>
                <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                  <Star className="size-3 fill-amber-400 text-amber-400" />
                  {d.rating} · {d.eta}
                </p>
                <p className="mt-1 text-sm">{d.serviceArea}</p>
                <p className="text-xs text-muted-foreground">{d.notes}</p>
              </div>
            </div>
          </label>
        ))}
      </div>
      <NativeButton type="submit" className="h-12 w-full rounded-full">
        Continue to tracking
      </NativeButton>
    </form>
  );
}
