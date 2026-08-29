"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { transactionLabel } from "@/lib/format";
import type { ModerationStatus } from "@/lib/types";

const TONE: Record<ModerationStatus, string> = {
  pending: "bg-amber-50 text-amber-900",
  under_review: "bg-sky-50 text-sky-900",
  resolved: "bg-emerald-50 text-emerald-900",
  suspended: "bg-red-50 text-red-900",
};

export default function AdminPage() {
  const { state, userById, productById } = useStore();
  const listingReports = state.reports.filter((r) => r.targetType === "listing");
  const userReports = state.reports.filter((r) => r.targetType === "user");
  const verifyIssues = state.users.filter(
    (u) => u.verificationStatus === "pending" || u.verificationStatus === "failed",
  );
  const suspicious = state.users.filter(
    (u) => !u.identityVerified && u.completedTransactions < 10,
  );

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase text-amber-700">
          Prototype moderation
        </p>
        <h1 className="text-2xl font-semibold">Admin dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Mock queues only. No real enforcement happens here.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          ["Reports", state.reports.length],
          ["Disputes", state.disputes.length],
          ["Verify issues", verifyIssues.length],
          ["Open orders", state.transactions.filter((t) => t.status !== "completed").length],
        ].map(([k, v]) => (
          <div key={String(k)} className="rounded-2xl bg-white p-4 ring-1 ring-border">
            <p className="text-2xl font-semibold">{v}</p>
            <p className="text-xs text-muted-foreground">{k}</p>
          </div>
        ))}
      </div>
      <Section title="Reported listings">
        {listingReports.length === 0 && <Empty />}
        {listingReports.map((r) => {
          const p = productById(r.targetId);
          return (
            <Row key={r.id} status={r.status} title={p?.title ?? r.targetId} body={r.description} href={p ? `/products/${p.id}` : "/explore"} />
          );
        })}
      </Section>
      <Section title="Reported people">
        {userReports.length === 0 && <Empty />}
        {userReports.map((r) => {
          const u = userById(r.targetId);
          return (
            <Row
              key={r.id}
              status={r.status}
              title={u?.name ?? r.targetId}
              body={r.description}
              href={u ? `/sellers/${u.id}` : "/explore"}
            />
          );
        })}
      </Section>
      <Section title="Open disputes">
        {state.disputes.map((d) => (
          <Row
            key={d.id}
            status={d.status}
            title={`${d.transactionId} · ${d.reason.replace("_", " ")}`}
            body={d.description}
            href={`/transactions/${d.transactionId}`}
          />
        ))}
      </Section>
      <Section title="Verification issues">
        {verifyIssues.map((u) => (
          <Row
            key={u.id}
            status={u.verificationStatus === "failed" ? "suspended" : "pending"}
            title={u.name}
            body={u.verificationStatus}
            href={`/sellers/${u.id}`}
          />
        ))}
      </Section>
      <Section title="Suspicious accounts">
        <p className="mb-2 text-xs text-muted-foreground">
          Heuristic for the demo: unverified + fewer than 10 deals. Not a real
          risk score.
        </p>
        {suspicious.map((u) => (
          <Row
            key={u.id}
            status="under_review"
            title={u.name}
            body={`${u.completedTransactions} deals · ${u.verificationStatus}`}
            href={`/sellers/${u.id}`}
          />
        ))}
      </Section>
      <p className="text-xs text-muted-foreground">
        Sample order statuses include {state.transactions.map((t) => transactionLabel(t.status)).join(", ")}.
      </p>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="mb-2 font-semibold">{title}</h2>
      <div className="space-y-2">{children}</div>
    </section>
  );
}

function Empty() {
  return <p className="text-sm text-muted-foreground">Nothing in this queue.</p>;
}

function Row({
  title,
  body,
  status,
  href,
}: {
  title: string;
  body: string;
  status: ModerationStatus;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-start justify-between gap-3 rounded-2xl bg-white p-4 ring-1 ring-border"
    >
      <div>
        <p className="font-medium">{title}</p>
        <p className="text-sm text-muted-foreground">{body}</p>
      </div>
      <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${TONE[status]}`}>
        {status.replace("_", " ")}
      </span>
    </Link>
  );
}
