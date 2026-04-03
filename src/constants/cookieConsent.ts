/** Stored in localStorage when the user accepts or declines non-essential cookies. */
export const COOKIE_CONSENT_STORAGE_KEY = "netseeds.cookieConsent" as const;

/**
 * Mirrored on the client so SSR can read the choice via `cookies()` — avoids a
 * post-hydration flash when only localStorage was used before.
 */
export const COOKIE_CONSENT_COOKIE_NAME = "netseeds_cookie_consent" as const;

/** Added on `<html>` by the head bootstrap when localStorage already has a choice. */
export const COOKIE_CONSENT_SUPPRESS_CLASS = "netseeds-cookie-consent-stored" as const;

/** Root node id for the dialog; used with the suppress class to hide SSR output before React. */
export const COOKIE_CONSENT_ROOT_ID = "netseeds-cookie-consent-root" as const;

/** Dispatched on the window after the user saves a choice (same-tab listeners). */
export const COOKIE_CONSENT_CHANGE_EVENT = "netseeds:cookie-consent-changed" as const;

export type CookieConsentStatus = "accepted" | "declined";

export function parseCookieConsentCookieValue(
  raw: string | undefined,
): CookieConsentStatus | null {
  if (raw === "accepted" || raw === "declined") return raw;
  return null;
}

function readConsentFromDocumentCookie(): CookieConsentStatus | null {
  if (typeof document === "undefined") return null;
  const prefix = `${COOKIE_CONSENT_COOKIE_NAME}=`;
  for (const part of document.cookie.split("; ")) {
    if (part.startsWith(prefix)) {
      const raw = decodeURIComponent(part.slice(prefix.length));
      return parseCookieConsentCookieValue(raw);
    }
  }
  return null;
}

export function readCookieConsent(): CookieConsentStatus | null {
  if (typeof window === "undefined") return null;
  try {
    const v = localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (v === "accepted" || v === "declined") return v;
  } catch {
    /* private mode / blocked storage */
  }
  return readConsentFromDocumentCookie();
}

const CONSENT_COOKIE_MAX_AGE = 365 * 24 * 60 * 60;

/** Persists to localStorage and a Path=/ cookie (SSR + refresh without flash). */
export function persistCookieConsentClient(value: CookieConsentStatus): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, value);
  } catch {
    /* private mode / blocked storage */
  }
  const secure = window.location.protocol === "https:";
  let cookie = `${COOKIE_CONSENT_COOKIE_NAME}=${encodeURIComponent(value)}; Path=/; Max-Age=${CONSENT_COOKIE_MAX_AGE}; SameSite=Lax`;
  if (secure) cookie += "; Secure";
  document.cookie = cookie;
}

/**
 * Runs in <head> before body paint: if localStorage already has a choice, hide any
 * SSR-injected banner and sync the cookie for the next full navigation.
 */
export function getCookieConsentHeadBootstrapScript(): string {
  const k = JSON.stringify(COOKIE_CONSENT_STORAGE_KEY);
  const n = JSON.stringify(COOKIE_CONSENT_COOKIE_NAME);
  const cls = JSON.stringify(COOKIE_CONSENT_SUPPRESS_CLASS);
  const maxAge = String(CONSENT_COOKIE_MAX_AGE);
  return `(function(){try{var k=${k},n=${n},cls=${cls},v=localStorage.getItem(k);if(v!=="accepted"&&v!=="declined")return;document.documentElement.classList.add(cls);var p=n+"=",ok=false,i,d=document.cookie.split("; ");for(i=0;i<d.length;i++){if(d[i].indexOf(p)===0){ok=true;break}}if(!ok){var s=location.protocol==="https:"?"; Secure":"";document.cookie=p+encodeURIComponent(v)+"; Path=/; Max-Age=${maxAge}; SameSite=Lax"+s}}catch(e){}})();`;
}

/**
 * Use to gate non-essential scripts (analytics, marketing pixels, etc.).
 * Returns false on the server and when consent is missing or declined.
 */
export function hasCookieConsent(): boolean {
  return readCookieConsent() === "accepted";
}

/** For `useSyncExternalStore` — fires when consent changes in this tab or via `storage`. */
export function subscribeCookieConsent(onChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  window.addEventListener(COOKIE_CONSENT_CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(COOKIE_CONSENT_CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}
