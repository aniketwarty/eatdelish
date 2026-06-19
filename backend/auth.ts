import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// Minimal shared-password gate for /admin. This is intentionally simple — good
// enough for a small team site. For real multi-user auth, swap this for a
// proper provider (NextAuth/Auth.js, Clerk, etc.); the call sites below
// (requireAdmin / assertAdmin) are the only things that would need to change.

const COOKIE = "ed_admin";

export function adminEnabled(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD);
}

// Deterministic, non-guessable token derived from the password. Not meant to
// be cryptographically strong — just to avoid storing the password in a cookie.
function expectedToken(): string {
  return Buffer.from(`ed:${process.env.ADMIN_PASSWORD}`).toString("base64url");
}

export async function isAdmin(): Promise<boolean> {
  if (!adminEnabled()) return true; // gate disabled when no password is set
  const store = await cookies();
  return store.get(COOKIE)?.value === expectedToken();
}

// For Server Components: bounce to the login page when not authed.
export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) redirect("/admin/login");
}

// For Server Actions: hard-fail. Actions are reachable via direct POST, so
// every mutation must check this regardless of the UI.
export async function assertAdmin(): Promise<void> {
  if (!(await isAdmin())) throw new Error("Unauthorized");
}

export async function login(password: string): Promise<boolean> {
  if (!adminEnabled()) return true;
  if (password !== process.env.ADMIN_PASSWORD) return false;
  const store = await cookies();
  store.set(COOKIE, expectedToken(), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return true;
}

export async function logout(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE);
}
