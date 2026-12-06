import { NextResponse } from "next/server";

const COOKIE = "gift_access";

// HMAC-SHA256 (hex) of a fixed message, keyed with AUTH_SECRET.
// The API route creates the same value after a correct password.
async function sign(secret, message) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function middleware(req) {
  const secret = process.env.AUTH_SECRET;
  const token = req.cookies.get(COOKIE)?.value;
  const ok = secret && token && token === (await sign(secret, "unlocked-v1"));

  if (ok) return NextResponse.next();

  // not unlocked: send her back to the lock screen
  const url = req.nextUrl.clone();
  url.pathname = "/";
  url.search = "";
  return NextResponse.redirect(url);
}

// every page and image that must stay hidden until the password is entered
export const config = {
  matcher: [
    "/our-story/:path*",
    "/birthday-surprise/:path*",
    "/letter/:path*",
    "/memories/:path*",
    "/images/:path*",
  ],
};