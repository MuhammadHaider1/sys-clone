import type { Metadata } from "next";
import page from "@/content/pages/blog__production-grade-llm-systems.json";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/blog/production-grade-llm-systems/" },
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/blog/production-grade-llm-systems/",
    siteName: "SysStacks",
    images: [{ url: "/images/og-default.jpg" }],
    type: "website",
  },
};

export default function Page() {
  return <PageShell html={page.html} />;
}
