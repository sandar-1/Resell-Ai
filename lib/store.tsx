"use client";

import {
  createContext,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import { createInitialState } from "@/lib/mock-data";
import type {
  AppState,
  ChatMessage,
  Conversation,
  DisputeRecord,
  Product,
  ProductCondition,
  ReportRecord,
  Transaction,
  TransactionStatus,
  VerificationStatus,
} from "@/lib/types";

type Action =
  | { type: "add_listing"; product: Product }
  | { type: "send_message"; message: ChatMessage; conversation: Conversation }
  | { type: "block_conversation"; conversationId: string }
  | { type: "create_transaction"; transaction: Transaction }
  | {
      type: "update_transaction";
      id: string;
      status: TransactionStatus;
      note: string;
      deliveryProviderId?: string;
    }
  | { type: "add_report"; report: ReportRecord }
  | { type: "add_dispute"; dispute: DisputeRecord }
  | { type: "toggle_follow"; sellerId: string }
  | {
      type: "set_verification";
      status: VerificationStatus;
      fullName?: string;
      documentName?: string;
      selfieName?: string;
    }
  | { type: "reset" };

function nowIso() {
  return new Date().toISOString();
}

function uid(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "add_listing":
      return { ...state, products: [action.product, ...state.products] };
    case "send_message": {
      const exists = state.conversations.some(
        (c) => c.id === action.conversation.id,
      );
      return {
        ...state,
        conversations: exists
          ? state.conversations
          : [action.conversation, ...state.conversations],
        messages: [...state.messages, action.message],
      };
    }
    case "block_conversation":
      return {
        ...state,
        conversations: state.conversations.map((c) =>
          c.id === action.conversationId ? { ...c, blocked: true } : c,
        ),
      };
    case "create_transaction":
      return {
        ...state,
        transactions: [action.transaction, ...state.transactions],
      };
    case "update_transaction":
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.id
            ? {
                ...t,
                status: action.status,
                updatedAt: nowIso(),
                deliveryProviderId:
                  action.deliveryProviderId ?? t.deliveryProviderId,
                timeline: [
                  ...t.timeline,
                  { status: action.status, at: nowIso(), note: action.note },
                ],
              }
            : t,
        ),
      };
    case "add_report":
      return { ...state, reports: [action.report, ...state.reports] };
    case "add_dispute":
      return {
        ...state,
        disputes: [action.dispute, ...state.disputes],
        transactions: state.transactions.map((t) =>
          t.id === action.dispute.transactionId
            ? {
                ...t,
                status: "disputed",
                updatedAt: nowIso(),
                timeline: [
                  ...t.timeline,
                  {
                    status: "disputed",
                    at: nowIso(),
                    note: "A dispute was opened.",
                  },
                ],
              }
            : t,
        ),
      };
    case "toggle_follow": {
      const has = state.followedSellerIds.includes(action.sellerId);
      return {
        ...state,
        followedSellerIds: has
          ? state.followedSellerIds.filter((id) => id !== action.sellerId)
          : [...state.followedSellerIds, action.sellerId],
      };
    }
    case "set_verification":
      return {
        ...state,
        verificationDraft: {
          status: action.status,
          fullName: action.fullName ?? state.verificationDraft.fullName,
          documentName:
            action.documentName ?? state.verificationDraft.documentName,
          selfieName: action.selfieName ?? state.verificationDraft.selfieName,
        },
        users: state.users.map((u) =>
          u.id === state.currentUserId
            ? {
                ...u,
                verificationStatus: action.status,
                identityVerified: action.status === "verified",
              }
            : u,
        ),
      };
    case "reset":
      return createInitialState();
    default:
      return state;
  }
}

interface StoreValue {
  state: AppState;
  currentUser: AppState["users"][number];
  userById: (id: string) => AppState["users"][number] | undefined;
  productById: (id: string) => Product | undefined;
  addListing: (input: {
    title: string;
    price: number;
    category: Product["category"];
    condition: ProductCondition;
    location: Product["location"];
    township: string;
    description: string;
    images: string[];
  }) => Product;
  ensureConversation: (productId: string) => Conversation;
  sendMessage: (conversationId: string, text: string) => void;
  blockConversation: (conversationId: string) => void;
  startPurchase: (productId: string, mode: "buy" | "reserve") => Transaction;
  updateTransaction: (
    id: string,
    status: TransactionStatus,
    note: string,
    deliveryProviderId?: string,
  ) => void;
  submitReport: (input: Omit<ReportRecord, "id" | "createdAt" | "status" | "reporterId">) => void;
  submitDispute: (input: Omit<DisputeRecord, "id" | "createdAt" | "status">) => void;
  toggleFollow: (sellerId: string) => void;
  setVerification: (patch: {
    status: VerificationStatus;
    fullName?: string;
    documentName?: string;
    selfieName?: string;
  }) => void;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, createInitialState);

  const value = useMemo<StoreValue>(() => {
    const userById = (id: string) => state.users.find((u) => u.id === id);
    const productById = (id: string) => state.products.find((p) => p.id === id);
    const currentUser = userById(state.currentUserId)!;

    return {
      state,
      currentUser,
      userById,
      productById,
      addListing: (input) => {
        const product: Product = {
          id: uid("p"),
          sellerId: state.currentUserId,
          createdAt: nowIso(),
          featured: false,
          nearby: input.location === currentUser.city,
          deliveryAvailable: true,
          meetupAvailable: true,
          sold: false,
          ...input,
          township: input.township || currentUser.township,
        };
        dispatch({ type: "add_listing", product });
        return product;
      },
      ensureConversation: (productId) => {
        const product = productById(productId);
        if (!product) throw new Error("Product not found");
        const existing = state.conversations.find(
          (c) =>
            c.productId === productId &&
            c.buyerId === state.currentUserId &&
            c.sellerId === product.sellerId,
        );
        if (existing) return existing;
        const conversation: Conversation = {
          id: uid("c"),
          productId,
          buyerId: state.currentUserId,
          sellerId: product.sellerId,
          blocked: false,
        };
        dispatch({
          type: "send_message",
          conversation,
          message: {
            id: uid("m"),
            conversationId: conversation.id,
            senderId: state.currentUserId,
            text: "Hello — I’m interested in this listing.",
            sentAt: nowIso(),
          },
        });
        return conversation;
      },
      sendMessage: (conversationId, text) => {
        const conversation = state.conversations.find(
          (c) => c.id === conversationId,
        );
        if (!conversation) return;
        const message: ChatMessage = {
          id: uid("m"),
          conversationId,
          senderId: state.currentUserId,
          text,
          sentAt: nowIso(),
        };
        dispatch({ type: "send_message", message, conversation });
      },
      blockConversation: (conversationId) =>
        dispatch({ type: "block_conversation", conversationId }),
      startPurchase: (productId, mode) => {
        const product = productById(productId);
        if (!product) throw new Error("Product not found");
        const open = state.transactions.find(
          (t) =>
            t.productId === productId &&
            t.buyerId === state.currentUserId &&
            !["completed", "cancelled"].includes(t.status),
        );
        if (open) return open;
        const status: TransactionStatus = mode === "reserve" ? "reserved" : "pending";
        const transaction: Transaction = {
          id: uid("tx"),
          productId,
          buyerId: state.currentUserId,
          sellerId: product.sellerId,
          status,
          createdAt: nowIso(),
          updatedAt: nowIso(),
          timeline: [
            {
              status,
              at: nowIso(),
              note:
                mode === "reserve"
                  ? "You reserved this item. Waiting for the seller to confirm."
                  : "Buy request sent. Waiting for the seller to confirm.",
            },
          ],
        };
        dispatch({ type: "create_transaction", transaction });
        return transaction;
      },
      updateTransaction: (id, status, note, deliveryProviderId) =>
        dispatch({
          type: "update_transaction",
          id,
          status,
          note,
          deliveryProviderId,
        }),
      submitReport: (input) => {
        const report: ReportRecord = {
          ...input,
          id: uid("rp"),
          reporterId: state.currentUserId,
          status: "pending",
          createdAt: nowIso(),
        };
        dispatch({ type: "add_report", report });
      },
      submitDispute: (input) => {
        const dispute: DisputeRecord = {
          ...input,
          id: uid("ds"),
          status: "pending",
          createdAt: nowIso(),
        };
        dispatch({ type: "add_dispute", dispute });
      },
      toggleFollow: (sellerId) => dispatch({ type: "toggle_follow", sellerId }),
      setVerification: (patch) =>
        dispatch({ type: "set_verification", ...patch }),
    };
  }, [state]);

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
