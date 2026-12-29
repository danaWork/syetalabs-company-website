"use client";

import { useState } from "react";
import { send } from "./ui";

export default function DeleteProfile({ url, label, next }: { url: string; label: string; next: string }) {
  const [asking, setAsking] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function remove() {
    setBusy(true);
    const res = await send(url, "DELETE");
    if (res.ok) return void (window.location.href = next);
    setBusy(false);
    setError(res.error ?? "Please try again.");
  }

  return (
    <div className="mt-10 border-t border-line pt-6">
      {asking ? (
        <div className="flex flex-wrap items-center gap-4">
          <p className="w-full font-medium">Delete this profile and its CVs for good? This can&apos;t be undone.</p>
          <button onClick={remove} disabled={busy} className="rounded-full bg-clay px-5 py-2.5 font-medium text-white disabled:opacity-60">{label}</button>
          <button onClick={() => setAsking(false)} className="font-medium underline underline-offset-2">Keep it</button>
          {error && <p role="alert" className="w-full text-sm font-medium text-clay">{error}</p>}
        </div>
      ) : (
        <button onClick={() => setAsking(true)} className="text-sm font-medium text-clay underline underline-offset-2">{label}</button>
      )}
    </div>
  );
}
