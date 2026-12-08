import type { Metadata } from "next";
import page from "@/content/pages/projects__northgate-retail.json";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/projects/northgate-retail/" },
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/projects/northgate-retail/",
    siteName: "SysStacks",
    images: [{ url: "/images/og-default.jpg" }],
    type: "website",
  },
};

export default function Page() {
  return <PageShell html={page.html} />;
}
