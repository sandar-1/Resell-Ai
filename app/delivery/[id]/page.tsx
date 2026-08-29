"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { Star } from "lucide-react";
import { useStore } from "@/lib/store";
import { formatMMK, transactionLabel } from "@/lib/format";
import { NativeButton } from "@/components/ui/native-button";

export default function DeliveryPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { state, productById, updateTransaction } = useStore();
  const tx = state.transactions.find((t) => t.id === id);
  const [selected, setSelected] = useState(
    tx?.deliveryProviderId ?? state.deliveryProviders[0]?.id ?? "",
  );

  if (!tx) {
    return <p>Order not found. Start from a product page.</p>;
  }

  const order = tx;
  const product = productById(order.productId);

  function confirm(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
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
    <form
      onSubmit={confirm}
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
        {state.deliveryProviders.map((d) => (
          <label
            key={d.id}
            className="block cursor-pointer rounded-3xl bg-white p-4 ring-2 ring-border has-[:checked]:ring-primary"
          >
            <div className="flex items-start gap-3">
              <input
                type="radio"
                name="delivery"
                value={d.id}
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
      <NativeButton type="submit" className="h-12 w-full rounded-full">
        Continue to tracking
      </NativeButton>
    </form>
  );
}
