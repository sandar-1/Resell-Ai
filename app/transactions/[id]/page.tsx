"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useStore } from "@/lib/store";
import { formatMMK, transactionLabel } from "@/lib/format";
import type { TransactionStatus } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { ActionLink } from "@/components/ui/action-link";

const FLOW: TransactionStatus[] = [
  "pending",
  "reserved",
  "confirmed",
  "preparing",
  "out_for_delivery",
  "delivered",
  "completed",
];

export default function TransactionPage() {
  const { id } = useParams<{ id: string }>();
  const { state, productById, userById, updateTransaction } = useStore();
  const tx = state.transactions.find((t) => t.id === id);

  if (!tx) return <p>Transaction not found.</p>;

  const order = tx;
  const product = productById(order.productId);
  const seller = userById(order.sellerId);
  const buyer = userById(order.buyerId);
  const delivery = state.deliveryProviders.find(
    (d) => d.id === order.deliveryProviderId,
  );
  const idx = FLOW.indexOf(order.status);

  function advanceStatus() {
    const next = FLOW[idx + 1];
    if (!next) return;
    const notes: Partial<Record<TransactionStatus, string>> = {
      confirmed: "Seller confirmed the order.",
      preparing: "Seller is packing the item.",
      out_for_delivery: "Handed to the courier.",
      delivered: "Marked as delivered.",
      completed: "Buyer confirmed receipt. Order complete.",
    };
    updateTransaction(
      order.id,
      next,
      notes[next] ?? `Order moved to ${transactionLabel(next)}.`,
    );
  }

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase text-muted-foreground">
          Order {order.id}
        </p>
        <h1 className="text-2xl font-semibold">{transactionLabel(order.status)}</h1>
      </div>
      {product && (
        <Link
          href={`/products/${product.id}`}
          className="flex gap-3 rounded-3xl bg-white p-3 ring-1 ring-border"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={product.images[0]} alt="" className="size-16 rounded-xl object-cover" />
          <div>
            <p className="font-medium">{product.title}</p>
            <p className="text-sm text-primary">{formatMMK(product.price)}</p>
          </div>
        </Link>
      )}
      <ol className="space-y-3">
        {FLOW.map((step, i) => {
          const done = idx >= i && !["cancelled", "disputed"].includes(order.status);
          const current = order.status === step;
          return (
            <li key={step} className="flex gap-3">
              <span
                className={`mt-0.5 size-3 rounded-full ${
                  done ? "bg-primary" : "bg-border"
                }`}
              />
              <div>
                <p className={`text-sm ${current ? "font-semibold" : ""}`}>
                  {transactionLabel(step)}
                </p>
              </div>
            </li>
          );
        })}
        {(order.status === "cancelled" || order.status === "disputed") && (
          <li className="text-sm font-semibold text-destructive">
            {transactionLabel(order.status)}
          </li>
        )}
      </ol>
      <ul className="space-y-2 rounded-2xl bg-muted p-4 text-sm">
        {order.timeline.map((e, i) => (
          <li key={i}>
            <span className="font-medium">{transactionLabel(e.status)}</span>
            <span className="text-muted-foreground"> — {e.note}</span>
          </li>
        ))}
      </ul>
      <p className="text-sm text-muted-foreground">
        Seller {seller?.name} · Buyer {buyer?.name}
        {delivery ? ` · ${delivery.name}` : ""}
      </p>
      <div className="flex flex-wrap gap-2">
        {order.status === "pending" || order.status === "reserved" ? (
          <Button
            className="h-10 rounded-full px-4"
            onClick={() =>
              updateTransaction(order.id, "confirmed", "Seller confirmed the order.")
            }
          >
            Seller confirms
          </Button>
        ) : null}
        {!order.deliveryProviderId &&
          ["pending", "reserved", "confirmed"].includes(order.status) && (
            <ActionLink
              href={`/delivery/${order.id}`}
              variant="outline"
              className="h-10 rounded-full px-4"
            >
              Select delivery
            </ActionLink>
          )}
        {order.status === "delivered" && (
          <Button
            className="h-10 rounded-full px-4"
            onClick={() =>
              updateTransaction(
                order.id,
                "completed",
                "Buyer confirmed the item arrived as expected.",
              )
            }
          >
            Confirm receipt
          </Button>
        )}
        {idx >= 0 && idx < FLOW.length - 1 && order.status !== "delivered" && (
          <Button
            variant="secondary"
            className="h-10 rounded-full px-4"
            onClick={advanceStatus}
          >
            Advance status (demo)
          </Button>
        )}
        {order.status !== "cancelled" && order.status !== "completed" && (
          <Button
            variant="outline"
            className="h-10 rounded-full px-4"
            onClick={() =>
              updateTransaction(order.id, "cancelled", "Order cancelled in the prototype.")
            }
          >
            Cancel
          </Button>
        )}
        {order.status !== "disputed" && order.status !== "completed" && (
          <ActionLink
            href={`/report?dispute=${order.id}`}
            variant="ghost"
            className="h-10 rounded-full px-4 text-destructive"
          >
            Open dispute
          </ActionLink>
        )}
      </div>
    </div>
  );
}
