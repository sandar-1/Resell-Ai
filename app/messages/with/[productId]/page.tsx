import { redirect } from "next/navigation";
import { createInitialState } from "@/lib/mock-data";

export default async function StartChatForProduct({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;
  const state = createInitialState();
  const conversation = state.conversations.find((c) => c.productId === productId);
  if (conversation) {
    redirect(`/messages/${conversation.id}`);
  }
  redirect(`/messages?product=${encodeURIComponent(productId)}`);
}
