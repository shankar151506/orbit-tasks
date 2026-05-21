import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import {
  COOKIE_NAME,
  createToken,
  sessionCookieOptions,
  verifyToken,
  type SessionUser,
} from "./auth-token";

export type { SessionUser };
export { COOKIE_NAME, createToken, sessionCookieOptions, verifyToken };

// 8 rounds in dev (~fast), 10 in production (still secure, much faster than 12)
const BCRYPT_ROUNDS =
  process.env.BCRYPT_ROUNDS != null
    ? Number(process.env.BCRYPT_ROUNDS)
    : process.env.NODE_ENV === "production"
      ? 10
      : 8;

export async function hashPassword(password: string) {
  return bcrypt.hash(password, BCRYPT_ROUNDS);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  // JWT already carries id/email/name — skip extra DB round-trip per request
  return verifyToken(token);
}
