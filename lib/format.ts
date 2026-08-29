import type {
  CategoryId,
  LocationId,
  ProductCondition,
  TransactionStatus,
  VerificationStatus,
} from "@/lib/types";

export const CATEGORIES: { id: CategoryId; label: string; hint: string }[] = [
  { id: "phones", label: "Phones", hint: "Handsets & accessories" },
  { id: "electronics", label: "Electronics", hint: "Laptops, TVs, audio" },
  { id: "vehicles", label: "Vehicles", hint: "Bikes & scooters" },
  { id: "fashion", label: "Fashion", hint: "Clothes & jewellery" },
  { id: "home", label: "Home", hint: "Furniture & appliances" },
  { id: "cameras", label: "Cameras", hint: "Photo & video" },
  { id: "hobbies", label: "Hobbies", hint: "Music, books, sport" },
  { id: "baby", label: "Baby & kids", hint: "Strollers & toys" },
];

export const LOCATIONS: { id: LocationId; label: string }[] = [
  { id: "yangon", label: "Yangon" },
  { id: "mandalay", label: "Mandalay" },
  { id: "naypyidaw", label: "Naypyidaw" },
  { id: "taunggyi", label: "Taunggyi" },
];

export const CONDITIONS: { id: ProductCondition; label: string }[] = [
  { id: "brand_new", label: "Brand new" },
  { id: "like_new", label: "Like new" },
  { id: "good", label: "Good" },
  { id: "fair", label: "Fair" },
];

export function formatMMK(amount: number) {
  return `${amount.toLocaleString("en-US")} MMK`;
}

export function locationLabel(id: LocationId) {
  return LOCATIONS.find((l) => l.id === id)?.label ?? id;
}

export function categoryLabel(id: CategoryId) {
  return CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

export function conditionLabel(id: ProductCondition) {
  return CONDITIONS.find((c) => c.id === id)?.label ?? id;
}

export function verificationLabel(status: VerificationStatus) {
  switch (status) {
    case "verified":
      return "Identity verified";
    case "pending":
      return "Verification pending";
    case "failed":
      return "Verification failed";
    default:
      return "Not verified";
  }
}

export function transactionLabel(status: TransactionStatus) {
  const map: Record<TransactionStatus, string> = {
    pending: "Pending",
    reserved: "Reserved",
    confirmed: "Confirmed",
    preparing: "Preparing",
    out_for_delivery: "Out for delivery",
    delivered: "Delivered",
    completed: "Completed",
    cancelled: "Cancelled",
    disputed: "Disputed",
  };
  return map[status];
}

export function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const hours = Math.floor(diff / 36e5);
  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return `${Math.floor(days / 30)}mo ago`;
}

export function accountAge(joinedAt: string) {
  const months = Math.max(
    1,
    Math.round((Date.now() - new Date(joinedAt).getTime()) / 2.628e9),
  );
  if (months < 12) return `${months} month${months === 1 ? "" : "s"} on ReSell`;
  const years = Math.floor(months / 12);
  return `${years}+ year${years === 1 ? "" : "s"} on ReSell`;
}
