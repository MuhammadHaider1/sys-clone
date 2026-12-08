import type { Metadata } from "next";
import page from "@/content/pages/services__mobile-development.json";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/services/mobile-development/" },
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/services/mobile-development/",
    siteName: "SysStacks",
    images: [{ url: "/images/og-default.jpg" }],
    type: "website",
  },
};

export default function Page() {
  return <PageShell html={page.html} />;
}
