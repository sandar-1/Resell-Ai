"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useStore } from "@/lib/store";
import { NativeButton } from "@/components/ui/native-button";

function StartChat() {
  const params = useSearchParams();
  const router = useRouter();
  const { ensureConversation } = useStore();
  const productId = params.get("product");
  const ensureRef = useRef(ensureConversation);
  ensureRef.current = ensureConversation;
  const [error, setError] = useState("");

  function go() {
    if (!productId) {
      router.replace("/messages");
      return;
    }
    try {
      const conversation = ensureRef.current(productId);
      router.replace(`/messages/${conversation.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not open chat.");
    }
  }

  useEffect(() => {
    go();
    // Intentionally only when productId is known.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId]);

  return (
    <div className="space-y-3 rounded-3xl bg-white p-6 ring-1 ring-border">
      <p className="text-sm text-muted-foreground">Opening chat…</p>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <NativeButton className="h-10 rounded-full px-4" onClick={go}>
        Continue to chat
      </NativeButton>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Opening chat…</p>}>
      <StartChat />
    </Suspense>
  );
}
