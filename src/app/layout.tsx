import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import { site } from "@/lib/site";
import "@/styles/globals.css";

const inter = Inter_Tight({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const title = `${site.name} | OPSC OCS / OAS Coaching in ${site.city}`;
  return {
    metadataBase: new URL(site.url),
    title, description: site.description,
    alternates: { canonical: "/" },
    openGraph: { title, description: site.description, url: "/", siteName: site.name, locale: "en_IN", type: "website" },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable}`} data-scroll-behavior="smooth">
      <body className="bg-background-full font-sans text-text-primary antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-background-primary-default focus:p-3">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
