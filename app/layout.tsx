import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { RevealInit, EnquireChip } from "@/components/Motion";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "ISKUL INDIA | Learn. Grow. Innovate. Empower India.", template: "%s | ISKUL INDIA" },
  description: "ISKUL INDIA is a national learning ecosystem connecting education, technology, agriculture and entrepreneurship.",
  applicationName: SITE_NAME,
};
export const viewport: Viewport = { themeColor: "#13294b", width: "device-width", initialScale: 1 };

const ld = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.webp`,
  description: "A national learning ecosystem connecting education, technology, agriculture and entrepreneurship.",
  parentOrganization: { "@type": "Organization", name: "LIOS LAB PRIVATE LIMITED" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <aside className="topbar" aria-label="Site notice"><div className="wrap">Information &amp; showcase site. Programmes shown are planned offerings.</div></aside>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <EnquireChip />
        <RevealInit />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </body>
    </html>
  );
}
