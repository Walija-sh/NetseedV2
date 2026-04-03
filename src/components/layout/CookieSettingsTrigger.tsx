"use client";

import { useCookieConsent } from "@/hooks/useCookieConsent";

/** Footer control to reopen the cookie banner and change the stored choice. */
export function CookieSettingsTrigger() {
  const { openCookieSettings } = useCookieConsent();

  return (
    <button
      type="button"
      onClick={openCookieSettings}
      className="text-left text-[14px] leading-[165%] text-white underline-offset-2 transition-colors hover:underline md:text-[16px]"
    >
      Cookie settings
    </button>
  );
}
