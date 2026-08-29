"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, Lock, Upload } from "lucide-react";
import { useStore } from "@/lib/store";
import { verificationLabel } from "@/lib/format";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import type { VerificationStatus } from "@/lib/types";

export default function VerifyPage() {
  const { state, setVerification } = useStore();
  const draft = state.verificationDraft;
  const [name, setName] = useState(draft.fullName);
  const [doc, setDoc] = useState(draft.documentName ?? "");
  const [selfie, setSelfie] = useState(draft.selfieName ?? "");
  const [notice, setNotice] = useState("");

  const steps = [
    Boolean(name.trim()),
    Boolean(doc),
    Boolean(selfie),
    draft.status === "verified" || draft.status === "pending",
  ];
  const progress = (steps.filter(Boolean).length / 4) * 100;

  function submit() {
    if (!name.trim() || !doc) {
      setNotice("Add your name and a document file name to continue.");
      return;
    }
    setVerification({
      status: "pending",
      fullName: name,
      documentName: doc,
      selfieName: selfie || undefined,
    });
    setNotice(
      "Submitted as Verification pending. This is a UI prototype — nothing is sent to a real ID service.",
    );
  }

  function setStatus(status: VerificationStatus) {
    setVerification({ status, fullName: name });
    setNotice(`Demo status set to ${verificationLabel(status)}.`);
  }

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div>
        <Link href="/" aria-label="ReSell AI home" className="mb-4 inline-flex">
          <Logo imageClassName="size-12" />
        </Link>
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
          Prototype only
        </p>
        <h1 className="text-2xl font-semibold">Identity verification</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Simulated flow. We never display NRC or ID numbers on public profiles.
        </p>
      </div>
      <div className="rounded-3xl bg-white p-5 ring-1 ring-border">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium">Status</p>
          <span className="rounded-full bg-muted px-3 py-1 text-sm">
            {verificationLabel(draft.status)}
          </span>
        </div>
        <Progress value={progress} className="mt-4" />
        <p className="mt-2 text-xs text-muted-foreground">
          {Math.round(progress)}% of this demo checklist
        </p>
      </div>
      <div className="space-y-4 rounded-3xl bg-white p-5 ring-1 ring-border">
        <label className="block text-sm font-medium">
          Name on your account
          <Input
            className="mt-1 h-11"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <div>
          <p className="text-sm font-medium">Identity document</p>
          <label className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed p-8 text-center">
            <Upload className="size-6 text-muted-foreground" />
            <span className="mt-2 text-sm">
              {doc || "Tap to choose a file (filename only)"}
            </span>
            <input
              type="file"
              className="hidden"
              accept="image/*,.pdf"
              onChange={(e) => setDoc(e.target.files?.[0]?.name ?? "")}
            />
          </label>
        </div>
        <div>
          <p className="text-sm font-medium">Optional selfie</p>
          <label className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed p-6 text-center">
            <span className="text-sm">
              {selfie || "Add a selfie image name"}
            </span>
            <input
              type="file"
              className="hidden"
              accept="image/*"
              onChange={(e) => setSelfie(e.target.files?.[0]?.name ?? "")}
            />
          </label>
        </div>
        <Button className="h-11 w-full rounded-full" onClick={submit}>
          Submit for review
        </Button>
        {notice && <p className="text-sm text-primary">{notice}</p>}
      </div>
      <div className="flex items-start gap-2 rounded-2xl bg-muted p-4 text-sm">
        <Lock className="mt-0.5 size-4 shrink-0" />
        Files stay on this device in the prototype. Reviewers would only see
        that a check passed — never your document number in the marketplace.
      </div>
      <div>
        <p className="mb-2 text-xs font-medium text-muted-foreground">
          Demo status controls
        </p>
        <div className="flex flex-wrap gap-2">
          {(
            [
              "not_verified",
              "pending",
              "verified",
              "failed",
            ] as VerificationStatus[]
          ).map((s) => (
            <Button
              key={s}
              size="sm"
              variant="outline"
              className="rounded-full"
              onClick={() => setStatus(s)}
            >
              {verificationLabel(s)}
            </Button>
          ))}
        </div>
      </div>
      {draft.status === "verified" && (
        <p className="inline-flex items-center gap-2 text-sm text-emerald-800">
          <CheckCircle2 className="size-4" />
          Your public badge currently reads Identity verified.
        </p>
      )}
    </div>
  );
}
