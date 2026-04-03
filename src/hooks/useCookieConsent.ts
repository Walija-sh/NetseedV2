"use client";

import { useCallback, useSyncExternalStore } from "react";

import { useCookieConsentContext } from "@/components/layout/CookieConsentProvider";
import {
  readCookieConsent,
  subscribeCookieConsent,
} from "@/constants/cookieConsent";

/**
 * Subscribes to consent changes and exposes `openCookieSettings` for the footer (or elsewhere).
 * Render analytics only when `hasConsent` is true (client-side).
 */
export function useCookieConsent() {
  const { openCookieSettings, initialServerConsent } = useCookieConsentContext();
  const getServerSnapshot = useCallback(
    () => initialServerConsent,
    [initialServerConsent],
  );
  const status = useSyncExternalStore(
    subscribeCookieConsent,
    readCookieConsent,
    getServerSnapshot,
  );

  return {
    status,
    /** True when non-essential scripts may load (user accepted). */
    hasConsent: status === "accepted",
    openCookieSettings,
  };
}
