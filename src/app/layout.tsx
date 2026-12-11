import type { Metadata } from "next";
import { Geist, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const siteUrl = "https://ahammed-shihab.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Shihab Ahammed — Computer Science & Security",
  description:
    "Computer science student in Dhaka working on network security, Linux systems, and local AI. Building tools that hold up.",
  keywords: [
    "Shihab Ahammed",
    "cybersecurity",
    "computer science",
    "Linux",
    "ethical hacking",
    "C++",
    "Python",
    "Bangladesh",
  ],
  authors: [{ name: "Shihab Ahammed", url: siteUrl }],
  creator: "Shihab Ahammed",
  openGraph: {
    title: "Shihab Ahammed — Computer Science & Security",
    description:
      "Computer science student in Dhaka working on network security, Linux systems, and local AI.",
    type: "website",
    url: siteUrl,
    siteName: "Shihab Ahammed",
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Shihab Ahammed — Computer Science & Security",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shihab Ahammed — Computer Science & Security",
    description:
      "Computer science student in Dhaka working on network security, Linux systems, and local AI.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${jetbrains.variable} ${instrument.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-bg text-fg font-sans antialiased min-h-screen flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-bg"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="flex-1 w-full">
          {children}
        </main>
        <Footer />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
