// src/app/layout.jsx
import { Roboto } from "next/font/google"; // 1. Geist hata kar Roboto import kiya
import "./globals.css";
import Header from "@/components/common/Header";


const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
});

export const metadata = {
  title: "Premium Tech Agency",
  description: "B2B Custom Software Development & SaaS Platforms",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${roboto.variable} h-full antialiased scroll-smooth`}
    >
    
      <body className="min-h-full flex flex-col font-sans text-zinc-900 bg-white ">
        <Header />
        {children}
      </body>
    </html>
  );
}