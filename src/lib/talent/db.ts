import { Pool, types } from "pg";

// Keep DATE columns as "YYYY-MM-DD" so they don't shift by a day across time zones.
types.setTypeParser(1082, (v) => v);

const globalForPool = globalThis as unknown as { talentPool?: Pool };

/** False until TALENT_DATABASE_URL is set, so the rest of the site works without it. */
export function talentConfigured() {
  return Boolean(process.env.TALENT_DATABASE_URL);
}

export function db(): Pool {
  if (!process.env.TALENT_DATABASE_URL) throw new Error("TALENT_DATABASE_URL is not set");
  if (!globalForPool.talentPool) {
    const pool = new Pool({
      connectionString: process.env.TALENT_DATABASE_URL,
      max: 3,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 10_000,
    });
    // An idle connection dropped by the server must not crash the process.
    pool.on("error", (err) => console.error("Talent database connection error:", err.message));
    globalForPool.talentPool = pool;
  }
  return globalForPool.talentPool;
}
