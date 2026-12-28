"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { buttonClass, fieldClass, send } from "./ui";

export default function SignIn() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = sent
      ? await send("/api/talent/verify", "POST", { email, code })
      : await send("/api/talent/code", "POST", { email });
    if (!res.ok) setError(res.error ?? "Please try again.");
    else if (sent) return router.push(res.next ?? "/talent/profile");
    else setSent(true);
    setBusy(false);
  }

  return (
    <form onSubmit={submit} className="rounded-lg bg-white p-6 text-ink sm:p-8">
      <h2 className="text-xl font-semibold">{sent ? "Check your email" : "Join or sign in"}</h2>
      <p className="mt-1.5 leading-relaxed text-ink-soft">
        {sent ? (
          <>We sent a 6-digit code to <span className="font-medium break-all text-ink">{email}</span>. If you don&apos;t see it, look in spam.</>
        ) : (
          "We'll email you a code. There's no password to remember."
        )}
      </p>
      {sent ? (
        <div className="mt-5">
          <label htmlFor="code" className="mb-2 block text-sm font-medium">6-digit code</label>
          <input
            id="code" key="code" autoFocus required inputMode="numeric" autoComplete="one-time-code" maxLength={7}
            value={code} onChange={(e) => setCode(e.target.value)}
            className={`${fieldClass} text-xl tracking-[0.3em] tabular-nums`}
          />
        </div>
      ) : (
        <div className="mt-5">
          <label htmlFor="email" className="mb-2 block text-sm font-medium">Email</label>
          <input
            id="email" type="email" required maxLength={200} autoComplete="email"
            value={email} onChange={(e) => setEmail(e.target.value)} className={fieldClass}
          />
        </div>
      )}
      {error && <p role="alert" className="mt-3 text-sm font-medium text-clay">{error}</p>}
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button disabled={busy} className={buttonClass}>{busy ? "One moment..." : sent ? "Continue" : "Email me a code"}</button>
        {sent && (
          <button
            type="button" className="text-sm font-medium text-moss underline underline-offset-2"
            onClick={() => { setSent(false); setCode(""); setError(""); }}
          >
            Change email or get a new code
          </button>
        )}
      </div>
    </form>
  );
}
