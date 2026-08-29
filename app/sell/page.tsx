import SellForm from "./sell-form";

export default async function SellPage({
  searchParams,
}: {
  searchParams: Promise<{ sample?: string }>;
}) {
  const { sample } = await searchParams;
  return <SellForm initialSample={sample === "1"} />;
}
