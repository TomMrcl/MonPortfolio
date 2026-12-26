import { auth } from "@/auth";

/** Returns the session only when it belongs to the configured administrator. */
export async function requireAdmin() {
  const session = await auth();
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const userEmail = session?.user?.email?.trim().toLowerCase();

  if (!adminEmail || !userEmail || userEmail !== adminEmail) return null;
  return session;
}
