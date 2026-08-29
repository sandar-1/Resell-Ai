"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { Star } from "lucide-react";
import { useStore } from "@/lib/store";
import { formatMMK, transactionLabel } from "@/lib/format";
import { Button } from "@/components/ui/button";

export default function DeliveryPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { state, updateTransaction, productById } = useStore();
  const tx = state.transactions.find((t) => t.id === id);
  const [selected, setSelected] = useState(
    tx?.deliveryProviderId ?? state.deliveryProviders[0]?.id,
  );

  if (!tx) {
    return <p>Order not found. Start from a product page.</p>;
  }

  const order = tx;
  const product = productById(order.productId);

  function confirm() {
    if (!selected) return;
    updateTransaction(
      order.id,
      "confirmed",
      "Delivery option selected. Waiting for the seller to prepare.",
      selected,
    );
    router.push(`/transactions/${order.id}`);
  }

  return (
    <div className="mx-auto max-w-xl space-y-5">
      <div>
        <h1 className="text-2xl font-semibold">Choose delivery</h1>
        <p className="text-sm text-muted-foreground">
          Fictional providers for this prototype. No courier API is connected.
        </p>
      </div>
      {product && (
        <p className="rounded-2xl bg-white p-4 text-sm ring-1 ring-border">
          {product.title} · {formatMMK(product.price)} · currently{" "}
          {transactionLabel(order.status)}
        </p>
      )}
      <div className="space-y-3">
        {state.deliveryProviders.map((d) => (
          <label
            key={d.id}
            className={`block cursor-pointer rounded-3xl bg-white p-4 ring-2 ${
              selected === d.id ? "ring-primary" : "ring-border"
            }`}
          >
            <div className="flex items-start gap-3">
              <input
                type="radio"
                name="delivery"
                checked={selected === d.id}
                onChange={() => setSelected(d.id)}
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
      <Button className="h-12 w-full rounded-full" onClick={confirm}>
        Continue to tracking
      </Button>
    </div>
  );
}
