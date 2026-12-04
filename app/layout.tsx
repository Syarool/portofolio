import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/layout/ScrollProgress";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Syahrul Ramadhana — Developer and IT Enthusiast",
  description:
    "Personal portfolio of Syahrul Ramadhana — Developer and IT Enthusiast experienced in building business systems (Kawan Apex, SatuPintu) and modern web applications.",
  keywords: [
    "Syahrul Ramadhana",
    "Developer and IT Enthusiast",
    "Business System Developer",
    "Web Developer",
    "PT Apex Mitra Prima",
    "Maganghub",
    "Kawan Apex",
    "kawanapex.site",
    "SatuPintu Kawan Apex",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Indonesia",
  ],
  authors: [{ name: "Syahrul Ramadhana" }],
  creator: "Syahrul Ramadhana",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://syahrulramadhana-portfolio.vercel.app",
    title: "Syahrul Ramadhana — Developer and IT Enthusiast",
    description:
      "Developer and IT Enthusiast · Business System Developer at PT. Apex Mitra Prima (Maganghub).",
    siteName: "Syahrul Ramadhana Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Syahrul Ramadhana — Developer and IT Enthusiast",
    description:
      "Developer and IT Enthusiast — building business systems and modern web experiences.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark scroll-smooth ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#0B0C10] text-[#F4F4F5] font-sans antialiased selection:bg-[#D89A5B]/30 selection:text-[#F4F4F5]">
        <ScrollProgress />
        <SmoothScroll>
          <Navbar />
          <main className="relative flex flex-col min-h-screen">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
