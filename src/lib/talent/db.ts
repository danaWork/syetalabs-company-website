import { Pool, types } from "pg";

// Keep DATE columns as "YYYY-MM-DD" so they don't shift by a day across time zones.
types.setTypeParser(1082, (v) => v);

const globalForPool = globalThis as unknown as { talentPool?: Pool };

// Neon can copy the string as a command, psql 'postgresql://...', so take only the address out of it.
const databaseUrl = () => process.env.TALENT_DATABASE_URL?.match(/postgres(?:ql)?:\/\/[^\s'"]+/)?.[0];

/** False until TALENT_DATABASE_URL is set, so the rest of the site works without it. */
export function talentConfigured() {
  return Boolean(databaseUrl());
}

export function db(): Pool {
  const connectionString = databaseUrl();
  if (!connectionString) throw new Error("TALENT_DATABASE_URL is not set");
  if (!globalForPool.talentPool) {
    const pool = new Pool({
      connectionString,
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
