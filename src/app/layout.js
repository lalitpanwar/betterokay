import { Roboto } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import SmoothScroll from "@/components/common/SmoothScroll";
import BackToTop from "@/components/common/BackToTop";
import JsonLd from "@/components/common/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { siteUrl, siteName, siteTagline, siteDescription } from "@/lib/site";

const fullTitle = `${siteName} - ${siteTagline}`;
const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

const roboto = Roboto({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: fullTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  authors: [{ name: siteName }],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName,
    title: fullTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: fullTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION && {
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  }),
};

export const viewport = {
  themeColor: "#030303",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${roboto.variable} h-full antialiased`}
    >
      {gtmId && <GoogleTagManager gtmId={gtmId} />}
      <body className="min-h-full flex flex-col font-sans text-zinc-900 bg-white ">
        {gtmId && (
          // Fallback for visitors with JavaScript disabled — @next/third-parties
          // only injects the JS-loaded script, not GTM's own noscript snippet.
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="gtm-noscript"
            />
          </noscript>
        )}
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />
        <SmoothScroll>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <BackToTop />
        </SmoothScroll>
      </body>
    </html>
  );
}
