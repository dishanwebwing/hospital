import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Motion } from "@/components/Motion";
import { site } from "@/config/site";
import "./globals.css";

const onest = Onest({ subsets: ["latin"], display: "swap", variable: "--font" });

const title = `${site.name} for hospitals and clinics`;
const description =
  "Hospital Management System for registration, doctors, beds, lab, pharmacy, billing, staff and reports. Made for hospitals and clinics. Book a demo.";

/** Vercel sets VERCEL_ENV to "production" only for the live website. Every other build,
 *  such as a preview branch, is hidden from Google. */
const isLive = process.env.VERCEL_ENV === "production";

export const metadata: Metadata = {
  robots: isLive ? undefined : { index: false, follow: false },
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title,
    description,
    url: "/",
    locale: "en_IN",
    images: [{ url: "/share.jpg", width: 1200, height: 630, alt: "Run your whole hospital from one system. A phone showing a sample screen with today’s numbers." }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/share.jpg"] },
};

export const viewport: Viewport = { themeColor: "#0B1F4A" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={onest.variable}>
      <body>
        <a className="skip" href="#main">Skip to main content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
