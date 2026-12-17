import { cookies } from "next/headers";

// Demo-grade admin auth. Credentials and token can be overridden via env;
// sensible defaults keep the demo working out of the box.
export const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@swiftexpress-demo.com";
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Demo123!";
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "swiftexpress-admin-session";
export const ADMIN_COOKIE = "se_admin";

export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  return store.get(ADMIN_COOKIE)?.value === ADMIN_TOKEN;
}

export async function setAdminCookie() {
  const store = await cookies();
  store.set(ADMIN_COOKIE, ADMIN_TOKEN, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 hours
  });
}

export async function clearAdminCookie() {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
}
