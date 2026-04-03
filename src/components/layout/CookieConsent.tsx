"use client";

import Link from "next/link";
import { useCallback, useEffect } from "react";

import { Button } from "@/components/common/Button";
import {
  COOKIE_CONSENT_CHANGE_EVENT,
  COOKIE_CONSENT_ROOT_ID,
  COOKIE_CONSENT_SUPPRESS_CLASS,
  type CookieConsentStatus,
  persistCookieConsentClient,
} from "@/constants/cookieConsent";
import { SITE_LINKS } from "@/constants/siteLinks";

type CookieConsentProps = {
  open: boolean;
  /** Called after a choice is stored so preference mode can close (e.g. footer reopen). */
  onResolved: () => void;
};

export function CookieConsent({ open, onResolved }: CookieConsentProps) {
  const dismiss = useCallback(
    (value: CookieConsentStatus) => {
      persistCookieConsentClient(value);
      try {
        document.documentElement.classList.add(COOKIE_CONSENT_SUPPRESS_CLASS);
      } catch {
        /* ignore */
      }
      window.dispatchEvent(new Event(COOKIE_CONSENT_CHANGE_EVENT));
      onResolved();
    },
    [onResolved],
  );

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.getElementById("cookie-consent-accept")?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      id={COOKIE_CONSENT_ROOT_ID}
      className="fixed inset-0 z-[100] flex items-end justify-center p-4 sm:items-center sm:p-6"
    >
      <div
        className="absolute inset-0 bg-dark/45 backdrop-blur-[2px]"
        aria-hidden
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-consent-title"
        className="relative z-10 w-full max-w-[min(100%,520px)] rounded-[4px] border border-dark/[15%] bg-surface-light p-6 shadow-[0_12px_40px_rgba(14,14,15,0.14)] md:p-7"
      >
        <h2
          id="cookie-consent-title"
          className="text-[17px] font-semibold leading-[130%] tracking-[-0.03em] text-dark md:text-[18px]"
        >
          Cookies on this site
        </h2>
        <p className="mt-3 text-[14px] leading-[165%] text-dark/80 md:text-[15px]">
          We use cookies to improve your experience and to understand how our
          site is used. By continuing, you agree to our use of cookies as
          described in our{" "}
          <Link
            href={SITE_LINKS.cookie}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary underline decoration-primary/40 underline-offset-2 transition-colors hover:text-dark hover:decoration-dark"
          >
            Cookie Policy
          </Link>
          . You can change your mind at any time.
        </p>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:mt-7 sm:flex-row sm:justify-end sm:gap-3">
          <Button
            type="button"
            variant="outline"
            size="lg"
            fullWidth
            className="sm:w-auto sm:min-w-[120px]"
            onClick={() => dismiss("declined")}
          >
            Decline
          </Button>
          <Button
            id="cookie-consent-accept"
            type="button"
            variant="accent"
            size="lg"
            fullWidth
            className="sm:w-auto sm:min-w-[120px]"
            onClick={() => dismiss("accepted")}
          >
            Accept
          </Button>
        </div>
      </div>
    </div>
  );
}
