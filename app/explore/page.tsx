import { Suspense } from "react";
import ExplorePage from "./explore-client";

export default function Page() {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Loading marketplace…</p>}>
      <ExplorePage />
    </Suspense>
  );
}
