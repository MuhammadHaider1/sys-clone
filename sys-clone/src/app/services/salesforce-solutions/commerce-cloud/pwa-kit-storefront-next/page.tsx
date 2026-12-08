import type { Metadata } from "next";
import page from "@/content/pages/services__salesforce-solutions__commerce-cloud__pwa-kit-storefront-next.json";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/services/salesforce-solutions/commerce-cloud/pwa-kit-storefront-next/" },
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/services/salesforce-solutions/commerce-cloud/pwa-kit-storefront-next/",
    siteName: "SysStacks",
    images: [{ url: "/images/og-default.jpg" }],
    type: "website",
  },
};

export default function Page() {
  return <PageShell html={page.html} />;
}
