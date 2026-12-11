import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Tajawal } from "next/font/google";
import Reveal from "@/components/Reveal";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  display: "swap",
});

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
  display: "swap",
  preload: false,
});

const title = "Dani Zein · I build AI systems for any company";
const description =
  "I build AI systems for any company and put AI into any workflow: agents that do real work, automations your team already uses, and the platform around them. Lebanon, working worldwide.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "website", siteName: "Dani Zein", url: "/" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  viewportFit: "cover",
  width: "device-width",
  initialScale: 1,
};

/** Marks the page as scripted before first paint, so reveal-on-scroll never flashes. */
const markJs = `document.documentElement.classList.add("js")`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${tajawal.variable} bg-black`} suppressHydrationWarning>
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
