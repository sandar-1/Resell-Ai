"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Flag, Send } from "lucide-react";
import { useStore } from "@/lib/store";
import { formatMMK } from "@/lib/format";
import { VerifiedBadge } from "@/components/trust/badges";
import { SafetyNote } from "@/components/trust/safety-note";
import { Button } from "@/components/ui/button";
import { ActionLink } from "@/components/ui/action-link";
import { Input } from "@/components/ui/input";

const QUICK = [
  "Is this still available?",
  "Can you provide more photos?",
  "Is the price negotiable?",
  "Can I inspect it before buying?",
];

export default function ConversationPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const {
    state,
    userById,
    productById,
    currentUser,
    sendMessage,
    blockConversation,
  } = useStore();
  const conversation = state.conversations.find((c) => c.id === id);
  const [text, setText] = useState("");
  const [blockedNotice, setBlockedNotice] = useState("");

  if (!conversation) {
    return <p>Conversation not found.</p>;
  }

  const convo = conversation;
  const product = productById(convo.productId);
  const otherId =
    convo.buyerId === currentUser.id
      ? convo.sellerId
      : convo.buyerId;
  const other = userById(otherId);
  const messages = state.messages.filter((m) => m.conversationId === id);

  function onSend(e?: FormEvent, preset?: string) {
    e?.preventDefault();
    const body = (preset ?? text).trim();
    if (!body || convo.blocked) return;
    sendMessage(convo.id, body);
    setText("");
  }

  function block() {
    blockConversation(convo.id);
    setBlockedNotice("You blocked this conversation. New messages are disabled.");
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4">
      <div className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-border">
        {other && (
          <Link href={`/sellers/${other.id}`} className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={other.avatar} alt="" className="size-12 rounded-2xl object-cover" />
            <div>
              <p className="font-semibold">{other.name}</p>
              <VerifiedBadge
                status={other.verificationStatus}
                trusted={other.trustedSeller}
              />
            </div>
          </Link>
        )}
        <div className="ml-auto flex gap-2">
          <ActionLink
            href={`/report?user=${otherId}&listing=${product?.id ?? ""}`}
            variant="ghost"
            size="sm"
            className="text-destructive"
          >
            <Flag className="size-4" />
            Report
          </ActionLink>
          <Button variant="outline" size="sm" onClick={block}>
            Block
          </Button>
        </div>
      </div>
      {product && (
        <Link
          href={`/products/${product.id}`}
          className="flex gap-3 rounded-2xl bg-white p-3 ring-1 ring-border"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.images[0]}
            alt=""
            className="size-16 rounded-xl object-cover"
          />
          <div>
            <p className="font-medium">{product.title}</p>
            <p className="text-sm text-primary">{formatMMK(product.price)}</p>
          </div>
        </Link>
      )}
      <SafetyNote />
      {blockedNotice && (
        <p className="text-sm text-destructive">{blockedNotice}</p>
      )}
      <div className="flex min-h-[320px] flex-col gap-2 rounded-3xl bg-white p-4 ring-1 ring-border">
        {messages.map((m) => {
          const mine = m.senderId === currentUser.id;
          return (
            <div
              key={m.id}
              className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${
                mine
                  ? "ml-auto bg-primary text-primary-foreground"
                  : "bg-muted"
              }`}
            >
              {m.text}
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-2">
        {QUICK.map((q) => (
          <button
            key={q}
            type="button"
            disabled={convo.blocked}
            onClick={() => onSend(undefined, q)}
            className="rounded-full bg-white px-3 py-1.5 text-xs ring-1 ring-border disabled:opacity-50"
          >
            {q}
          </button>
        ))}
      </div>
      <form onSubmit={onSend} className="flex gap-2">
        <Input
          value={text}
          disabled={convo.blocked}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a message"
          className="h-11 flex-1 rounded-full"
        />
        <Button
          type="submit"
          disabled={convo.blocked}
          className="h-11 rounded-full px-4"
        >
          <Send className="size-4" />
          Send
        </Button>
      </form>
      <Button variant="ghost" onClick={() => router.push("/messages")}>
        All conversations
      </Button>
    </div>
  );
}
