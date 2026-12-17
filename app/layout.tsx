import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import SmoothScroll from "@/components/providers/SmoothScroll";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BMW i7 concept: silence has presence",
  description:
    "A scroll-driven concept site for the BMW i7. Unofficial concept, not affiliated with BMW.",
  openGraph: {
    title: "BMW i7 concept: silence has presence",
    description: "A scroll-driven concept site for the BMW i7.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-bmw focus:px-4 focus:py-2 focus:text-mist"
        >
          Skip to content
        </a>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}