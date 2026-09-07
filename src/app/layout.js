import { Roboto } from "next/font/google";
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
      <body className="min-h-full flex flex-col font-sans text-zinc-900 bg-white ">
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
