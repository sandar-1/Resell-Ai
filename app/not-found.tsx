import Link from "next/link";

export default function NotFound() {
  return (
    <div className="rounded-3xl bg-white p-10 text-center ring-1 ring-border">
      <h1 className="text-xl font-semibold">Page not found</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        That link does not exist in this prototype.
      </p>
      <Link href="/" className="mt-4 inline-block text-sm text-primary">
        Back home
      </Link>
    </div>
  );
}
