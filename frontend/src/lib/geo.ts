import geoip from "geoip-lite";
import type { Market } from "./types";

/**
 * Resolves the request's client IP to a Market. Nigeria -> local, everything
 * else (including unresolvable/private/dev IPs) -> international. Defaulting
 * unknown to international is the safer commercial default: showing USD
 * pricing to a visitor we can't place is lower-risk than showing Naira
 * pricing to someone who isn't actually in Nigeria.
 */
export function marketFromIP(ip: string | null): Market {
  if (!ip) return "international";

  const geo = geoip.lookup(ip);
  return geo?.country === "NG" ? "local" : "international";
}

/**
 * Extracts the client IP from proxy headers. In production, Nginx must be
 * configured to forward the real client IP (see README/ARCHITECTURE.md) —
 * without `X-Forwarded-For`, every request appears to come from Nginx's own
 * address and this always falls back to "international".
 */
export function clientIPFromHeaders(headers: Headers): string | null {
  const forwardedFor = headers.get("x-forwarded-for");
  if (forwardedFor) {
    // First entry is the original client; the rest are intermediate proxies.
    return forwardedFor.split(",")[0].trim();
  }
  return headers.get("x-real-ip");
}

/**
 * Same as clientIPFromHeaders, but in dev falls back to asking a public
 * IP-echo service when the header IP can't be located (missing or loopback) — `next dev` has no
 * reverse proxy in front of it, so the request IP is always loopback and
 * geolocation is otherwise untestable on a local machine. Never runs in
 * production: real deployments sit behind Nginx forwarding the real client
 * IP (see clientIPFromHeaders), so the header is always present there.
 * ponytail: single ipify call, no retry/cache — fine for local dev only.
 */
export async function resolveClientIP(headers: Headers): Promise<string | null> {
  const ip = clientIPFromHeaders(headers);
  // `next dev` sets x-forwarded-for itself, to loopback (::1 / 127.0.0.1), which
  // geoip can't place; only a locatable IP counts as found.
  if (process.env.NODE_ENV === "production" || (ip && geoip.lookup(ip))) return ip;

  try {
    const res = await fetch("https://api.ipify.org?format=json", {
      cache: "no-store",
      signal: AbortSignal.timeout(2000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { ip?: string };
    return data.ip ?? null;
  } catch {
    return null;
  }
}
