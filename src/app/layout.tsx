import type { Metadata } from "next";
import { Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollReveals from "@/components/ScrollReveals";
import { SITE_URL } from "@/lib/utils";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Zunaid Hasan — AI Engineer & Full-Stack Developer",
    template: "%s — Zunaid Hasan",
  },
  description:
    "Zunaid Hasan is an AI Engineer and Full-Stack Developer building intelligent digital systems, automation architectures and modern web applications.",
  keywords: [
    "AI Engineer",
    "Full-Stack Developer",
    "Zunaid Hasan",
    "Bangladesh",
    "Next.js",
    "Automation",
    "LLM systems",
  ],
  openGraph: {
    type: "website",
    siteName: "Zunaid Hasan",
    title: "Zunaid Hasan — AI Engineer & Full-Stack Developer",
    description:
      "Building intelligent digital systems, automation architectures and modern web applications.",
    url: SITE_URL,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zunaid Hasan — AI Engineer & Full-Stack Developer",
    description:
      "Building intelligent digital systems, automation architectures and modern web applications.",
  },
  robots: { index: true, follow: true },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Zunaid Hasan",
  jobTitle: "AI Engineer & Full-Stack Developer",
  url: SITE_URL,
  email: "mailto:connect.zunaid@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  },
  sameAs: [
    "https://linkedin.com/in/zunaid-ishan",
    "https://github.com/zunaidhasan",
  ],
  knowsAbout: [
    "AI Engineering",
    "Full-Stack Development",
    "Automation Systems",
    "Quality Assurance",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-black">
        <noscript>
          <style>{`
            .hero-anim { opacity: 1 !important; }
            .hero-rise, [data-reveal-mask] .mask-inner { transform: none !important; }
          `}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <SmoothScroll />
        <ScrollReveals />
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
