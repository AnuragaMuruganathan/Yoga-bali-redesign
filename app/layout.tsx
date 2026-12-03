import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import LayoutMetrics from "@/components/LayoutMetrics";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yoga Bali | Yogalehrerausbildung & Retreats seit 2005",
  description:
    "Deutschsprachige 200h Yogalehrerausbildung, Yoga Urlaub und Retreats auf Bali mit Beate McLatchie. Kleine Gruppen, persönliche Begleitung und Yoga Alliance Zertifizierung.",
  icons: { icon: "/images/logo.webp" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#d8d1b2",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="de">
      <body>
        <LayoutMetrics />
        {children}
      </body>
    </html>
  );
}
