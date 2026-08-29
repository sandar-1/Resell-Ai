"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useStore } from "@/lib/store";
import { transactionLabel } from "@/lib/format";
import type { ReportReason } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const REASONS: { id: ReportReason; label: string }[] = [
  { id: "scam", label: "Scam" },
  { id: "fake_product", label: "Fake product" },
  { id: "misleading", label: "Misleading description" },
  { id: "fake_identity", label: "Fake identity" },
  { id: "suspicious", label: "Suspicious behavior" },
  { id: "harassment", label: "Harassment" },
  { id: "payment_fraud", label: "Payment fraud" },
  { id: "other", label: "Other" },
];

function ReportForm() {
  const params = useSearchParams();
  const { submitReport, submitDispute, state } = useStore();
  const listing = params.get("listing") ?? "";
  const user = params.get("user") ?? "";
  const disputeTx = params.get("dispute") ?? "";
  const [mode, setMode] = useState<"report" | "dispute">(
    disputeTx ? "dispute" : "report",
  );
  const [reason, setReason] = useState<ReportReason>("suspicious");
  const [description, setDescription] = useState("");
  const [evidence, setEvidence] = useState(false);
  const [txId, setTxId] = useState(disputeTx);
  const [done, setDone] = useState("");

  function submit() {
    if (!description.trim()) {
      setDone("Please describe what happened.");
      return;
    }
    if (mode === "dispute") {
      if (!txId) {
        setDone("Select the order to dispute.");
        return;
      }
      submitDispute({
        transactionId: txId,
        reason,
        description: description.trim(),
        hasEvidence: evidence,
      });
      setDone("Dispute submitted. Status: Pending (mock).");
      return;
    }
    submitReport({
      reason,
      description: description.trim(),
      targetType: listing ? "listing" : "user",
      targetId: listing || user || "unknown",
    });
    setDone("Report submitted to moderation. Status: Pending (mock).");
  }

  return (
    <div className="mx-auto max-w-xl space-y-5">
      <div>
        <h1 className="text-2xl font-semibold">Report & disputes</h1>
        <p className="text-sm text-muted-foreground">
          Prototype forms. Submissions appear on the admin dashboard in this
          browser session.
        </p>
      </div>
      <div className="flex gap-2">
        <Button
          variant={mode === "report" ? "default" : "outline"}
          className="rounded-full"
          onClick={() => setMode("report")}
        >
          Report
        </Button>
        <Button
          variant={mode === "dispute" ? "default" : "outline"}
          className="rounded-full"
          onClick={() => setMode("dispute")}
        >
          Dispute
        </Button>
      </div>
      {mode === "report" && (
        <p className="text-sm text-muted-foreground">
          {listing ? `Listing ${listing}` : user ? `Person ${user}` : "General report"}
        </p>
      )}
      {mode === "dispute" && (
        <label className="block text-sm font-medium">
          Related order
          <select
            className="mt-1 h-11 w-full rounded-xl border px-2 text-sm"
            value={txId}
            onChange={(e) => setTxId(e.target.value)}
          >
            <option value="">Select</option>
            {state.transactions.map((t) => (
              <option key={t.id} value={t.id}>
                {t.id} · {transactionLabel(t.status)}
              </option>
            ))}
          </select>
        </label>
      )}
      <fieldset>
        <legend className="text-sm font-medium">Reason</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {REASONS.map((r) => (
            <label
              key={r.id}
              className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm ring-1 ring-border"
            >
              <input
                type="radio"
                name="reason"
                checked={reason === r.id}
                onChange={() => setReason(r.id)}
              />
              {r.label}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="block text-sm font-medium">
        What happened
        <Textarea
          className="mt-1 min-h-28"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={evidence}
          onChange={(e) => setEvidence(e.target.checked)}
        />
        I have photos or chat screenshots (conceptual — not uploaded)
      </label>
      <Button className="h-11 w-full rounded-full" onClick={submit}>
        {mode === "dispute" ? "Submit dispute" : "Submit report"}
      </Button>
      {done && <p className="text-sm text-primary">{done}</p>}
      <section>
        <h2 className="font-semibold">Your disputes</h2>
        <ul className="mt-2 space-y-2 text-sm">
          {state.disputes.map((d) => (
            <li key={d.id} className="rounded-2xl bg-white p-3 ring-1 ring-border">
              <p className="font-medium capitalize">{d.status.replace("_", " ")}</p>
              <p className="text-muted-foreground">{d.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default function ReportPage() {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <ReportForm />
    </Suspense>
  );
}
