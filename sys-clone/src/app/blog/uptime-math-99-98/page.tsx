import type { Metadata } from "next";
import page from "@/content/pages/blog__uptime-math-99-98.json";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/blog/uptime-math-99-98/" },
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/blog/uptime-math-99-98/",
    siteName: "SysStacks",
    images: [{ url: "/images/og-default.jpg" }],
    type: "website",
  },
};

export default function Page() {
  return <PageShell html={page.html} />;
}
