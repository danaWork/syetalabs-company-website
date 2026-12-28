import { NextResponse } from "next/server";
import { signedIn } from "@/lib/talent/api";
import { endSession } from "@/lib/talent/auth";

export const POST = signedIn("member", async () => {
  await endSession();
  return NextResponse.json({ ok: true });
});
