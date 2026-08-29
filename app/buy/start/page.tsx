"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useStore } from "@/lib/store";
import { NativeButton } from "@/components/ui/native-button";

function StartBuy() {
  const params = useSearchParams();
  const router = useRouter();
  const { startPurchase } = useStore();
  const productId = params.get("product");
  const mode = params.get("mode") === "reserve" ? "reserve" : "buy";
  const startRef = useRef(startPurchase);
  startRef.current = startPurchase;
  const [error, setError] = useState("");

  function go() {
    if (!productId) {
      router.replace("/explore");
      return;
    }
    try {
      const tx = startRef.current(productId, mode);
      router.replace(`/delivery/${tx.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create order.");
    }
  }

  useEffect(() => {
    go();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId, mode]);

  return (
    <div className="space-y-3 rounded-3xl bg-white p-6 ring-1 ring-border">
      <p className="text-sm text-muted-foreground">Creating your order…</p>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <NativeButton className="h-10 rounded-full px-4" onClick={go}>
        Continue to delivery
      </NativeButton>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Creating your order…</p>}>
      <StartBuy />
    </Suspense>
  );
}
