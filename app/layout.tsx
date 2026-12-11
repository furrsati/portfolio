import type { Metadata, Viewport } from "next";
import { Inter, Tajawal } from "next/font/google";
import Reveal from "@/components/Reveal";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
  display: "swap",
  preload: false,
});

const title = "Dani Zein · AI systems engineer";
const description =
  "Dani Zein builds the systems companies run on, and puts AI into every workflow. Technical lead at Proof of Talk: tickets, door check-in, badge printing, the internal system and the community app. Lebanon, working worldwide.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "website", siteName: "Dani Zein", url: "/" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#fbfbfd",
  colorScheme: "light",
  viewportFit: "cover",
  width: "device-width",
  initialScale: 1,
};

/** Marks the page as scripted before first paint, so reveal-on-scroll never flashes. */
const markJs = `document.documentElement.classList.add("js")`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${tajawal.variable} bg-paper`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: markJs }} />
      </head>
      <body className="antialiased">
        {children}
        <Reveal />
      </body>
    </html>
  );
}
