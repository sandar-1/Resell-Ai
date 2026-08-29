"use client";

import { Suspense, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useStore } from "@/lib/store";

function StartBuy() {
  const params = useSearchParams();
  const router = useRouter();
  const { startPurchase } = useStore();
  const productId = params.get("product");
  const mode = params.get("mode") === "reserve" ? "reserve" : "buy";
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    if (!productId) {
      router.replace("/explore");
      return;
    }
    ran.current = true;
    const tx = startPurchase(productId, mode);
    router.replace(`/delivery/${tx.id}`);
  }, [productId, mode, startPurchase, router]);

  return <p className="text-sm text-muted-foreground">Creating your order…</p>;
}

export default function Page() {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Creating your order…</p>}>
      <StartBuy />
    </Suspense>
  );
}
