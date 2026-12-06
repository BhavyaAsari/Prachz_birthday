
import { NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "node:crypto";

export const dynamic = "force-dynamic";

const COOKIE = "gift_access";

// Generate the signed access token
const makeToken = (secret) =>
  createHmac("sha256", secret)
    .update("unlocked-v1")
    .digest("hex");

// Safely compare the cookie with the expected token
function isValidToken(token, secret) {
  if (!token || !/^[a-f0-9]{64}$/i.test(token)) {
    return false;
  }

  const actual = Buffer.from(token, "hex");
  const expected = Buffer.from(makeToken(secret), "hex");

  return (
    actual.length === expected.length &&
    timingSafeEqual(actual, expected)
  );
}

// Check whether she has already unlocked the website
export async function GET(req) {
  const secret = process.env.AUTH_SECRET;
  const token = req.cookies.get(COOKIE)?.value;

  const unlocked = Boolean(secret) &&
    isValidToken(token, secret);

  return NextResponse.json({ unlocked });
}

// Verify password and create the access cookie
export async function POST(req) {
  const real = process.env.GIFT_PASSWORD;
  const secret = process.env.AUTH_SECRET;

  if (!real || !secret) {
    return NextResponse.json(
      { ok: false, error: "not configured" },
      { status: 500 }
    );
  }

  const body = await req.json().catch(() => ({}));

  // Small delay to slow down password guessing
  await new Promise((resolve) => setTimeout(resolve, 700));

  // Ignore spaces at the beginning/end and capitalization
  const password =
    typeof body?.password === "string"
      ? body.password.trim().toLowerCase()
      : "";

  const a = Buffer.from(password);
  const b = Buffer.from(real.trim().toLowerCase());

  const ok =
    a.length === b.length &&
    timingSafeEqual(a, b);

  if (!ok) {
    return NextResponse.json(
      { ok: false },
      { status: 401 }
    );
  }

  // Password correct: create access cookie
  const res = NextResponse.json({ ok: true });

  res.cookies.set(COOKIE, makeToken(secret), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return res;
}
