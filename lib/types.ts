export type VerificationStatus =
  | "not_verified"
  | "pending"
  | "verified"
  | "failed";

export type ProductCondition = "brand_new" | "like_new" | "good" | "fair";

export type TransactionStatus =
  | "pending"
  | "reserved"
  | "confirmed"
  | "preparing"
  | "out_for_delivery"
  | "delivered"
  | "completed"
  | "cancelled"
  | "disputed";

export type ReportReason =
  | "scam"
  | "fake_product"
  | "misleading"
  | "fake_identity"
  | "suspicious"
  | "harassment"
  | "payment_fraud"
  | "other";

export type ModerationStatus =
  | "pending"
  | "under_review"
  | "resolved"
  | "suspended";

export type CategoryId =
  | "phones"
  | "electronics"
  | "vehicles"
  | "fashion"
  | "home"
  | "cameras"
  | "hobbies"
  | "baby";

export type LocationId = "yangon" | "mandalay" | "naypyidaw" | "taunggyi";

export interface Review {
  id: string;
  fromUserId: string;
  rating: number;
  text: string;
  date: string;
  as: "buyer" | "seller";
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  city: LocationId;
  township: string;
  bio: string;
  verificationStatus: VerificationStatus;
  identityVerified: boolean;
  trustedSeller: boolean;
  rating: number;
  positiveReviewPercent: number;
  completedTransactions: number;
  responseRate: number;
  joinedAt: string;
  followerCount: number;
  reviews: Review[];
  trustNotes: string[];
}

export interface Product {
  id: string;
  sellerId: string;
  title: string;
  price: number;
  category: CategoryId;
  condition: ProductCondition;
  location: LocationId;
  township: string;
  description: string;
  images: string[];
  createdAt: string;
  featured: boolean;
  nearby: boolean;
  deliveryAvailable: boolean;
  meetupAvailable: boolean;
  sold: boolean;
}

export interface LiveSession {
  id: string;
  sellerId: string;
  productId: string;
  title: string;
  viewers: number;
  startedAt: string;
  thumbnail: string;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  sentAt: string;
}

export interface Conversation {
  id: string;
  productId: string;
  buyerId: string;
  sellerId: string;
  blocked: boolean;
}

export interface DeliveryProvider {
  id: string;
  name: string;
  rating: number;
  eta: string;
  fee: number;
  serviceArea: string;
  notes: string;
}

export interface Transaction {
  id: string;
  productId: string;
  buyerId: string;
  sellerId: string;
  status: TransactionStatus;
  deliveryProviderId?: string;
  createdAt: string;
  updatedAt: string;
  timeline: { status: TransactionStatus; at: string; note: string }[];
}

export interface ReportRecord {
  id: string;
  reason: ReportReason;
  description: string;
  targetType: "user" | "listing" | "message";
  targetId: string;
  reporterId: string;
  status: ModerationStatus;
  createdAt: string;
}

export interface DisputeRecord {
  id: string;
  transactionId: string;
  reason: ReportReason;
  description: string;
  hasEvidence: boolean;
  status: ModerationStatus;
  createdAt: string;
}

export interface AppState {
  users: User[];
  products: Product[];
  conversations: Conversation[];
  messages: ChatMessage[];
  transactions: Transaction[];
  reports: ReportRecord[];
  disputes: DisputeRecord[];
  liveSessions: LiveSession[];
  deliveryProviders: DeliveryProvider[];
  currentUserId: string;
  followedSellerIds: string[];
  verificationDraft: {
    status: VerificationStatus;
    fullName: string;
    documentName?: string;
    selfieName?: string;
  };
}
