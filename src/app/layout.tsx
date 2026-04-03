import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { Manrope } from "next/font/google";
import Script from "next/script";

import { CookieConsentProvider } from "@/components/layout/CookieConsentProvider";
import {
  COOKIE_CONSENT_COOKIE_NAME,
  getCookieConsentHeadBootstrapScript,
  parseCookieConsentCookieValue,
} from "@/constants/cookieConsent";
import { SITE_URL } from "@/constants/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});

const defaultTitle = "NetSeeds | AI Tech Lab";
const defaultDescription =
  "NetSeeds partners with corporations and founders to design, deploy, and scale AI systems that transform workflows and create new businesses.";
const ogDescription =
  "Design, deploy, and scale intelligent systems for your company with NetSeeds.";

/** Social preview image (relative to `metadataBase`). Prefer a 1200×630 PNG for best crawler support. */
const defaultOgImage = "/assets/Logo.svg";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultTitle,
    template: "%s | NetSeeds",
  },
  description: defaultDescription,
  keywords: [
    "NetSeeds",
    "AI",
    "artificial intelligence",
    "enterprise AI",
    "AI consulting",
    "strategic partnership",
  ],
  authors: [{ name: "NetSeeds", url: SITE_URL }],
  creator: "NetSeeds",
  publisher: "NetSeeds",
  icons: {
    icon: [
      {
        url: "/assets/icons/logoMark.svg",
        type: "image/svg+xml",
      },
    ],
    shortcut: "/assets/icons/logoMark.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "NetSeeds",
    title: defaultTitle,
    description: ogDescription,
    images: [
      {
        url: defaultOgImage,
        alt: "NetSeeds — AI Tech Lab",
        type: "image/svg+xml",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: ogDescription,
    images: [defaultOgImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const initialServerConsent = parseCookieConsentCookieValue(
    cookieStore.get(COOKIE_CONSENT_COOKIE_NAME)?.value,
  );

  return (
    <html
      lang="en"
      className={`${manrope.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col font-manrope"
        suppressHydrationWarning
      >
        <Script
          id="netseeds-cookie-consent-bootstrap"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: getCookieConsentHeadBootstrapScript(),
          }}
        />
        <CookieConsentProvider initialServerConsent={initialServerConsent}>
          {children}
        </CookieConsentProvider>
      </body>
    </html>
  );
}
