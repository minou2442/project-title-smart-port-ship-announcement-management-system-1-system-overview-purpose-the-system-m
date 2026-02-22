"use server";

import { cookies } from "next/headers";
import { authService, type AuthUser } from "./services/auth.service";

const SESSION_COOKIE = "port_session";

export async function getSession(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE);
  
  if (!sessionCookie?.value) {
    return null;
  }
  
  return authService.verifySession(sessionCookie.value);
}

export async function setSession(user: AuthUser): Promise<void> {
  const cookieStore = await cookies();
  const sessionToken = authService.createSession(user);
  
  cookieStore.set(SESSION_COOKIE, sessionToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24, // 24 hours
    path: "/",
  });
}

export async function clearSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function requireAuth(): Promise<AuthUser> {
  const session = await getSession();
  if (!session) {
    throw new Error("Unauthorized");
  }
  return session;
}

export async function requireAdmin(): Promise<AuthUser> {
  const session = await requireAuth();
  if (session.role !== "admin") {
    throw new Error("Forbidden: Admin access required");
  }
  return session;
}
