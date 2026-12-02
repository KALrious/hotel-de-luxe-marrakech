import type { Metadata, Viewport } from "next";
import { Gloock, Hanken_Grotesk } from "next/font/google";
import MotionProvider from "@/components/motion/MotionProvider";
import JsonLd from "@/components/JsonLd";
import { siteSchema } from "@/lib/schema";
import "./globals.css";

const gloock = Gloock({
  variable: "--font-gloock",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

// Runs before paint: enables motion-only pre-hiding of the hero, with a safety
// timeout so the hero can never stay hidden if scripts fail.
const motionBootstrap = `(function(){try{var d=document.documentElement;if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('motion');setTimeout(function(){d.classList.add('motion-ready')},2500)}}catch(e){}})();`;

export const metadata: Metadata = {
  title: "Hôtel de Luxe Marrakech - Le Guide d'Exception",
  description: "Référencement des plus beaux hôtels de luxe à Marrakech, avec une mise en avant exclusive du Palais Ronsard Relais & Châteaux.",
  metadataBase: new URL('https://www.hotel-de-luxe-marrakech.com'),
  icons: {
    icon: [
      { url: "/icon.svg", sizes: "any" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      { url: "/apple-icon-57x57.png", sizes: "57x57", type: "image/png" },
      { url: "/apple-icon-60x60.png", sizes: "60x60", type: "image/png" },
      { url: "/apple-icon-72x72.png", sizes: "72x72", type: "image/png" },
      { url: "/apple-icon-76x76.png", sizes: "76x76", type: "image/png" },
      { url: "/apple-icon-114x114.png", sizes: "114x114", type: "image/png" },
      { url: "/apple-icon-120x120.png", sizes: "120x120", type: "image/png" },
      { url: "/apple-icon-144x144.png", sizes: "144x144", type: "image/png" },
      { url: "/apple-icon-152x152.png", sizes: "152x152", type: "image/png" },
      { url: "/apple-icon-180x180.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "apple-touch-icon-precomposed",
        url: "/apple-icon-precomposed.png",
      },
    ],
  },
  openGraph: {
    title: "Hôtel de Luxe Marrakech - Le Guide d'Exception",
    description: "Référencement des plus beaux hôtels de luxe à Marrakech, avec une mise en avant exclusive du Palais Ronsard Relais & Châteaux.",
    siteName: "Hôtel de Luxe Marrakech",
    images: [
      {
        url: "/images/hotels/palais-ronsard-hero.webp",
        width: 1200,
        height: 630,
        alt: "Hôtel de Luxe Marrakech",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: 'summary_large_image',
    title: "Hôtel de Luxe Marrakech - Le Guide d'Exception",
    description: "Référencement des plus beaux hôtels de luxe à Marrakech, avec une mise en avant exclusive du Palais Ronsard Relais & Châteaux.",
    images: ["/images/hotels/palais-ronsard-hero.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0f1a17",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootstrap }} />
      </head>
      <body
        className={`${gloock.variable} ${hanken.variable} font-sans antialiased bg-ink text-bone`}
      >
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[var(--z-skip)] focus:bg-clay focus:px-4 focus:py-3 focus:text-ink"
        >
          Aller au contenu
        </a>
        <JsonLd data={siteSchema()} />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
