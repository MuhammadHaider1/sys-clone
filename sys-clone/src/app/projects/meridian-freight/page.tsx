import type { Metadata } from "next";
import page from "@/content/pages/projects__meridian-freight.json";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/projects/meridian-freight/" },
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/projects/meridian-freight/",
    siteName: "SysStacks",
    images: [{ url: "/images/og-default.jpg" }],
    type: "website",
  },
};

export default function Page() {
  return <PageShell html={page.html} />;
}
