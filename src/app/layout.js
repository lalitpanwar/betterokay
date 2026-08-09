// src/app/layout.jsx
import { Roboto } from "next/font/google"; // 1. Geist hata kar Roboto import kiya
import "lenis/dist/lenis.css";
import "./globals.css";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import SmoothScroll from "@/components/common/SmoothScroll";
import JsonLd from "@/components/common/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { siteUrl, siteName, siteDescription } from "@/lib/site";

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Better Okay — Custom Software Development & SaaS Studio",
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  keywords: [
    "custom software development",
    "SaaS development agency",
    "B2B software studio",
    "admin dashboard development",
    "LMS platform development",
    "remote full stack developers",
    "Next.js development agency",
    "Better Okay",
  ],
  authors: [{ name: siteName }],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName,
    title: "Better Okay — Custom Software Development & SaaS Studio",
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: "Better Okay — Custom Software Development & SaaS Studio",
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
        </SmoothScroll>
      </body>
    </html>
  );
}
