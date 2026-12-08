import type { Metadata } from "next";
import page from "@/content/pages/blog__small-senior-pods.json";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/blog/small-senior-pods/" },
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/blog/small-senior-pods/",
    siteName: "SysStacks",
    images: [{ url: "/images/og-default.jpg" }],
    type: "website",
  },
};

export default function Page() {
  return <PageShell html={page.html} />;
}
