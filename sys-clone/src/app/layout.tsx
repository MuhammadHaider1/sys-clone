import type { Metadata } from "next";
import {
  SiteChat,
  SiteEffects,
  SiteFooter,
  SiteHeader,
} from "@/components/SiteChrome";
import { MetaPixel } from "@/components/MetaPixel";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "SysStacks — Engineering Digital Solutions That Scale",
    template: "%s",
  },
  description:
    "We build custom software, cloud, AI, and digital experiences that drive growth, streamline operations, and deliver measurable impact.",
  metadataBase: new URL("https://sysstacks.com"),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    siteName: "SysStacks",
    type: "website",
    images: [{ url: "/images/og-default.jpg" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Poppins:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        <noscript>
          <style>{`.reveal,.reveal-left{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
      </head>
      <body>
        <MetaPixel />
        <SiteHeader />
        {children}
        <SiteFooter />
        <SiteChat />
        <SiteEffects />
      </body>
    </html>
  );
}
