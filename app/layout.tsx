import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "../styles/globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "WaveMatch | Find Your Perfect Surf Coach in South Morocco",
  description:
    "Match with verified surf coaches in Taghazout, Tamraght, Imsouane, Agadir and across South Morocco. Swipe, match, and book instantly.",
  metadataBase: new URL("https://wavematch.example.com"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${fraunces.variable} ${inter.variable} font-body bg-bg text-ink`}>
        {children}
      </body>
    </html>
  );
}
