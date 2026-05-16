import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Tiro_Devanagari_Sanskrit } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { SmoothScrollProvider } from "@/components/layout/smooth-scroll-provider";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav";
import { WhatsAppFab } from "@/components/layout/whatsapp-fab";
import { SwipeablePage } from "@/components/layout/swipeable-page";
import { PageTransition } from "@/components/layout/page-transition";
import { SITE } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const tiro = Tiro_Devanagari_Sanskrit({
  subsets: ["devanagari", "latin"],
  weight: "400",
  variable: "--font-accent",
  display: "swap",
});

const description =
  "Krishnanjali — a Kerala institution dedicated to Kalakshetra-style Bharathanatyam since 1993. Academy, branches, art forms, and the Dance Collections house of costumes and ornaments — under the guidance of Smt. Preethy Sajeevan.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Krishnanjali — Bharathanatyam Academy & Dance Collections",
    template: "%s · Krishnanjali",
  },
  description,
  keywords: [
    "Bharathanatyam",
    "Kalakshetra",
    "Krishnanjali",
    "Preethy Sajeevan",
    "Kerala dance academy",
    "Kunnamkulam",
    "dance costumes",
    "temple jewellery",
    "Mohiniyattam",
    "Kuchipudi",
  ],
  authors: [{ name: SITE.academyName }],
  creator: SITE.academyName,
  publisher: SITE.academyName,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    title: "Krishnanjali — Where tradition takes form.",
    description,
    siteName: SITE.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "Krishnanjali — Where tradition takes form.",
    description,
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
  alternates: {
    canonical: SITE.url,
  },
};

export const viewport: Viewport = {
  themeColor: "#3a0808",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      style={{ backgroundColor: "#3a0808" }}
      className={cn(
        "h-full antialiased",
        inter.variable,
        cormorant.variable,
        tiro.variable,
      )}
    >
      <body className="min-h-full font-sans bg-maroon-900 text-ivory overflow-x-clip">
        <SmoothScrollProvider>
          <SiteHeader />
          <main className="bg-maroon-900 min-h-screen">
            <SwipeablePage>
              <PageTransition>{children}</PageTransition>
            </SwipeablePage>
          </main>
          <SiteFooter />
          <MobileBottomNav />
          <WhatsAppFab />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
