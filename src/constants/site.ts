/**
 * Canonical origin for absolute URLs in metadata (Open Graph, Twitter, canonical).
 * Set `NEXT_PUBLIC_SITE_URL` in production (e.g. https://netseeds.tech).
 */
export const SITE_URL =
  typeof process.env.NEXT_PUBLIC_SITE_URL === "string" &&
  process.env.NEXT_PUBLIC_SITE_URL.length > 0
    ? process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "")
    : "https://netseeds.tech";
