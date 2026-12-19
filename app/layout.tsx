import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const SITE = "https://emmanueladedeji.com";
const DESCRIPTION =
  "Emmanuel Adedeji, product leader for enterprise RegTech and AI. Former Head of Product at OPEX Consulting and RegTech365. Case studies, writing and CVs.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Emmanuel Adedeji · Product leader, RegTech & AI",
    template: "%s · Emmanuel Adedeji",
  },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "Emmanuel Adedeji",
    title: "Emmanuel Adedeji · Product leader, RegTech & AI",
    description:
      "Former Head of Product at OPEX Consulting and RegTech365. Case studies, writing and CVs.",
    images: ["/og.png"],
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

// Applies the saved light/dark choice before the page paints, so it never flashes the wrong theme.
const THEME_SCRIPT = `try{var t=localStorage.getItem("ea-theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <link
          rel="preload"
          href="/assets/fonts/bricolage-grotesque.woff2"
          as="font"
          type="font/woff2"
          crossOrigin=""
        />
        <link
          rel="preload"
          href="/assets/fonts/newsreader.woff2"
          as="font"
          type="font/woff2"
          crossOrigin=""
        />
      </head>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        {/* Page-visit counts in the Vercel dashboard (turn on Web Analytics in the project). */}
        <Analytics />
      </body>
    </html>
  );
}
