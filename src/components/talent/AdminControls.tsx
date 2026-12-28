"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { STATUSES, type Status } from "@/lib/talent/options";
import { buttonClass, fieldClass, send } from "./ui";

export default function AdminControls({ id, status, note }: { id: string; status: Status; note: string }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    const res = await send(`/api/talent/admin/${id}`, "POST", Object.fromEntries(new FormData(e.currentTarget)));
    setBusy(false);
    setMessage(res.ok ? "Saved" : (res.error ?? "Please try again."));
    if (res.ok) router.refresh();
  }

  return (
    <form onSubmit={save} className="mt-8 space-y-4 border-t border-line pt-6">
      <div>
        <label htmlFor="status" className="mb-2 block text-sm font-medium">Status</label>
        <select id="status" name="status" defaultValue={status} className={fieldClass}>
          {Object.entries(STATUSES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="admin_note" className="mb-2 block text-sm font-medium">Your notes</label>
        <textarea id="admin_note" name="admin_note" rows={4} maxLength={2000} defaultValue={note} placeholder="Which jobs you sent them to, and what the client said" className={fieldClass} />
      </div>
      <div className="flex items-center gap-4">
        <button disabled={busy} className={buttonClass}>Save</button>
        <span role="status" className="text-sm text-ink-soft">{message}</span>
      </div>
    </form>
  );
}
