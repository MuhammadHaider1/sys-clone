import type { Metadata } from "next";
import page from "@/content/pages/industries__healthcare.json";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/industries/healthcare/" },
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/industries/healthcare/",
    siteName: "SysStacks",
    images: [{ url: "/images/og-default.jpg" }],
    type: "website",
  },
};

export default function Page() {
  return <PageShell html={page.html} />;
}
