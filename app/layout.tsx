import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Motion } from "@/components/Motion";
import { TeacherPopup } from "@/components/TeacherPopup";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const dmSans = localFont({ src: "./fonts/dm-sans-latin-wght-normal.woff2", weight: "100 1000", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "ISKUL India | Learn. Grow. Innovate. Empower India.", template: "%s | ISKUL India" },
  description: "ISKUL India brings affordable, good-quality education to learners across India, connecting school, skills, agriculture and entrepreneurship.",
  applicationName: SITE_NAME,
};
export const viewport: Viewport = { themeColor: "#fcfbf7", width: "device-width", initialScale: 1 };

const ld = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.webp`,
  description: "Affordable, good-quality education for learners across India.",
  parentOrganization: { "@type": "Organization", name: "LIOS LAB PRIVATE LIMITED" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={dmSans.className}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <TeacherPopup />
        <Motion />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </body>
    </html>
  );
}
