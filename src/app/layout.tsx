import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Motion } from "@/components/Motion";
import { site } from "@/config/site";
import "./globals.css";

const onest = Onest({ subsets: ["latin"], display: "swap", variable: "--font" });

const title = `${site.name} | Hospital appointment, queue and records system`;
const description =
  "Online booking, live queue, digital prescriptions, billing, lab, pharmacy and reports for hospitals and clinics. Book a demo to see how it works.";

export const metadata: Metadata = {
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
    images: [{ url: "/share.jpg", width: 1200, height: 630, alt: "Less waiting. Better care. A 3D hospital with a calendar, token and ambulance." }],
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
