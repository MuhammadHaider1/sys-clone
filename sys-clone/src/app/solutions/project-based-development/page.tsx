import type { Metadata } from "next";
import page from "@/content/pages/solutions__project-based-development.json";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/solutions/project-based-development/" },
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/solutions/project-based-development/",
    siteName: "SysStacks",
    images: [{ url: "/images/og-default.jpg" }],
    type: "website",
  },
};

export default function Page() {
  return <PageShell html={page.html} />;
}
