import "server-only";
import { NextResponse } from "next/server";
import { isAdmin, sessionEmail } from "./auth";
import { talentConfigured } from "./db";

export const fail = (status: number, error: string, fields?: Record<string, string>) =>
  NextResponse.json({ ok: false, error, fields }, { status });

/** Browsers send this header on every request, so a form on another site can't act for a signed-in person. */
export const crossSite = (req: Request) => {
  const site = req.headers.get("sec-fetch-site");
  return site !== null && site !== "same-origin";
};

type Handler<C> = (req: Request, ctx: C, email: string) => Promise<Response>;

/** Wraps an API handler with the checks every signed-in talent route needs. */
export function signedIn<C>(role: "member" | "admin", handler: Handler<C>) {
  return async (req: Request, ctx: C): Promise<Response> => {
    try {
      if (!talentConfigured()) return fail(503, "The talent network isn't open yet.");
      if (req.method !== "GET" && crossSite(req)) return fail(403, "Please use the form on our website.");
      const email = await sessionEmail();
      if (!email) return fail(401, "Please sign in again.");
      if (role === "admin" && !isAdmin(email)) return fail(404, "Not found");
      return await handler(req, ctx, email);
    } catch (err) {
      console.error("Talent API error:", err);
      return fail(500, "Something went wrong on our side. Please try again.");
    }
  };
}
