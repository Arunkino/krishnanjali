import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Tiro_Devanagari_Sanskrit } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { SmoothScrollProvider } from "@/components/layout/smooth-scroll-provider";
import { SiteHeader } from "@/components/layout/site-header";
import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav";
import { WhatsAppFab } from "@/components/layout/whatsapp-fab";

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

export const metadata: Metadata = {
  title: {
    default: "Krishnanjali — Bharathanatyam Academy & Dance Collections",
    template: "%s · Krishnanjali",
  },
  description:
    "Krishnanjali — a Kerala institution dedicated to classical Indian dance since 1993. Kalakshetra-style Bharathanatyam, art forms, costumes & ornaments under the guidance of Smt. Preethy Sajeevan.",
  keywords: [
    "Bharathanatyam",
    "Kalakshetra",
    "Krishnanjali",
    "Preethy Sajeevan",
    "Kerala dance academy",
    "Kunnamkulam",
    "dance costumes",
    "Mohiniyattam",
  ],
};

export const viewport: Viewport = {
  themeColor: "#3a0808",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full antialiased",
        inter.variable,
        cormorant.variable,
        tiro.variable,
      )}
    >
      <body className="min-h-full font-sans bg-ivory text-ink">
        <SmoothScrollProvider>
          <SiteHeader />
          <main className="min-h-screen pb-16 md:pb-0">{children}</main>
          <MobileBottomNav />
          <WhatsAppFab />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
