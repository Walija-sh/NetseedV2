"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import { CookieConsent } from "@/components/layout/CookieConsent";
import {
  COOKIE_CONSENT_SUPPRESS_CLASS,
  type CookieConsentStatus,
  readCookieConsent,
  subscribeCookieConsent,
} from "@/constants/cookieConsent";

type CookieConsentContextValue = {
  openCookieSettings: () => void;
  initialServerConsent: CookieConsentStatus | null;
};

const CookieConsentContext = createContext<CookieConsentContextValue | null>(
  null,
);

export function CookieConsentProvider({
  children,
  initialServerConsent,
}: {
  children: ReactNode;
  initialServerConsent: CookieConsentStatus | null;
}) {
  const getServerSnapshot = useCallback(
    () => initialServerConsent,
    [initialServerConsent],
  );
  const consent = useSyncExternalStore(
    subscribeCookieConsent,
    readCookieConsent,
    getServerSnapshot,
  );
  const [forceOpen, setForceOpen] = useState(false);

  const open = consent === null || forceOpen;

  const openCookieSettings = useCallback(() => {
    if (typeof document !== "undefined") {
      document.documentElement.classList.remove(COOKIE_CONSENT_SUPPRESS_CLASS);
    }
    setForceOpen(true);
  }, []);

  const handleResolved = useCallback(() => {
    setForceOpen(false);
  }, []);

  const value = useMemo(
    () => ({
      openCookieSettings,
      initialServerConsent,
    }),
    [openCookieSettings, initialServerConsent],
  );

  return (
    <CookieConsentContext.Provider value={value}>
      {children}
      <CookieConsent open={open} onResolved={handleResolved} />
    </CookieConsentContext.Provider>
  );
}

export function useCookieConsentContext(): CookieConsentContextValue {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) {
    throw new Error(
      "useCookieConsentContext must be used within CookieConsentProvider",
    );
  }
  return ctx;
}
