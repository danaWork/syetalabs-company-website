import "server-only";
import { createHash, randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { db, talentConfigured } from "./db";

const COOKIE = "syeta_talent";
const SESSION_DAYS = 30;

const sha256 = (v: string) => createHash("sha256").update(v).digest("hex");
const codeHash = (email: string, code: string) => sha256(`${email}:${code}`);

/** People who can see every profile. Set TALENT_ADMIN_EMAILS to a comma-separated list to change it. */
export function isAdmin(email: string) {
  return (process.env.TALENT_ADMIN_EMAILS || "contact@syetalabs.org")
    .split(",")
    .some((e) => e.trim().toLowerCase() === email);
}

/** Returns a new 6-digit code, or null when this email or connection has asked for too many. */
export async function createCode(email: string, ip: string): Promise<string | null> {
  const ipHash = sha256(ip);
  const { rows } = await db().query(
    `select
       count(*) filter (where email = $1 and created_at > now() - interval '15 minutes')::int as recent,
       count(*) filter (where email = $1)::int as day,
       count(*) filter (where ip_hash = $2 and created_at > now() - interval '1 hour')::int as ip
     from talent_codes where (email = $1 or ip_hash = $2) and created_at > now() - interval '1 day'`,
    [email, ipHash],
  );
  if (rows[0].recent >= 3 || rows[0].day >= 10 || rows[0].ip >= 30) return null;

  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  await db().query(
    `insert into talent_codes (email, code_hash, ip_hash, expires_at) values ($1, $2, $3, now() + interval '15 minutes')`,
    [email, codeHash(email, code), ipHash],
  );
  // Housekeeping, so old codes and sessions don't pile up.
  await db().query(`delete from talent_codes where created_at < now() - interval '2 days'`);
  await db().query(`delete from talent_sessions where expires_at < now()`);
  return code;
}

/** Checks the newest code for this email. Each code allows five tries and works once. */
export async function checkCode(email: string, code: string): Promise<boolean> {
  const { rows } = await db().query(
    `update talent_codes set attempts = attempts + 1
     where id = (select id from talent_codes where email = $1 order by id desc limit 1)
       and used_at is null and expires_at > now() and attempts < 5
     returning id, code_hash`,
    [email],
  );
  if (!rows[0]) return false;
  if (!timingSafeEqual(Buffer.from(rows[0].code_hash), Buffer.from(codeHash(email, code)))) return false;
  const used = await db().query(`update talent_codes set used_at = now() where id = $1 and used_at is null`, [rows[0].id]);
  return used.rowCount === 1;
}

export async function startSession(email: string) {
  const token = randomBytes(32).toString("base64url");
  await db().query(
    `insert into talent_sessions (token_hash, email, expires_at) values ($1, $2, now() + make_interval(days => $3))`,
    [sha256(token), email, SESSION_DAYS],
  );
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 86400,
  });
}

export async function sessionEmail(): Promise<string | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token || !talentConfigured()) return null;
  const { rows } = await db().query(`select email from talent_sessions where token_hash = $1 and expires_at > now()`, [
    sha256(token),
  ]);
  return rows[0]?.email ?? null;
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await db().query(`delete from talent_sessions where token_hash = $1`, [sha256(token)]);
  jar.delete(COOKIE);
}
