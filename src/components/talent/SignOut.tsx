"use client";

import { send } from "./ui";

export default function SignOut() {
  return (
    <button
      className="text-sm font-medium text-ink-soft underline underline-offset-2 hover:text-ink"
      onClick={async () => {
        await send("/api/talent/logout", "POST");
        window.location.href = "/talent";
      }}
    >
      Sign out
    </button>
  );
}
