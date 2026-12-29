import { NextResponse } from "next/server";
import { z } from "zod";
import { fail, signedIn } from "@/lib/talent/api";
import { db } from "@/lib/talent/db";

type Ctx = { params: Promise<{ id: string }> };

const Body = z.object({ status: z.enum(["new", "approved", "hidden"]), admin_note: z.string().trim().max(2000) });

export const POST = signedIn<Ctx>("admin", async (req, { params }) => {
  const id = z.uuid().safeParse((await params).id);
  const body = Body.safeParse(await req.json().catch(() => null));
  if (!id.success || !body.success) return fail(400, "That change isn't valid.");
  const { rowCount } = await db().query(`update talent_profiles set status = $2, admin_note = $3 where id = $1`, [
    id.data, body.data.status, body.data.admin_note,
  ]);
  return rowCount ? NextResponse.json({ ok: true }) : fail(404, "This profile was deleted.");
});

/** For when a person asks us to remove them, or a CV was added by mistake. Deletes the CV and job CVs too. */
export const DELETE = signedIn<Ctx>("admin", async (_req, { params }) => {
  const id = z.uuid().safeParse((await params).id);
  if (!id.success) return fail(404, "Not found");
  await db().query(`delete from talent_profiles where id = $1`, [id.data]);
  return NextResponse.json({ ok: true });
});
