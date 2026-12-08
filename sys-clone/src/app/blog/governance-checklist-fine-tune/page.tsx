import type { Metadata } from "next";
import page from "@/content/pages/blog__governance-checklist-fine-tune.json";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/blog/governance-checklist-fine-tune/" },
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/blog/governance-checklist-fine-tune/",
    siteName: "SysStacks",
    images: [{ url: "/images/og-default.jpg" }],
    type: "website",
  },
};

export default function Page() {
  return <PageShell html={page.html} />;
}
