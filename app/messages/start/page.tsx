"use client";

import { Suspense, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useStore } from "@/lib/store";

function StartChat() {
  const params = useSearchParams();
  const router = useRouter();
  const { ensureConversation } = useStore();
  const productId = params.get("product");
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    if (!productId) {
      router.replace("/messages");
      return;
    }
    ran.current = true;
    const conversation = ensureConversation(productId);
    router.replace(`/messages/${conversation.id}`);
  }, [productId, ensureConversation, router]);

  return <p className="text-sm text-muted-foreground">Opening chat…</p>;
}

export default function Page() {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Opening chat…</p>}>
      <StartChat />
    </Suspense>
  );
}
