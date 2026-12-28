export const fieldClass =
  "w-full rounded-md border border-line bg-white px-4 py-3 text-ink placeholder-ink-soft/60 transition focus:border-ink focus:outline-none";
export const buttonClass =
  "rounded-full bg-ink px-7 py-3 font-medium text-paper transition hover:bg-moss disabled:opacity-60";
export const quietButtonClass =
  "rounded-full border border-line bg-white px-5 py-2.5 font-medium text-ink transition hover:border-ink disabled:opacity-60";

type Result<T> = { ok: boolean; error?: string; fields?: Record<string, string> } & Partial<T>;

/** Calls a talent API route and always comes back with a message a person can read. */
export async function send<T = { next: string }>(url: string, method: "POST" | "DELETE", body?: FormData | object): Promise<Result<T>> {
  try {
    const isForm = body instanceof FormData;
    const res = await fetch(url, {
      method,
      body: isForm ? body : body && JSON.stringify(body),
      headers: body && !isForm ? { "Content-Type": "application/json" } : undefined,
    });
    const json = (await res.json().catch(() => null)) as Result<T> | null;
    return json ?? ({ ok: false, error: "Something went wrong. Please try again." } as Result<T>);
  } catch {
    return { ok: false, error: "No connection. Check your internet and try again." } as Result<T>;
  }
}
