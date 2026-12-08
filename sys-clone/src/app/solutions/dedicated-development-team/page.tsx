import type { Metadata } from "next";
import page from "@/content/pages/solutions__dedicated-development-team.json";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/solutions/dedicated-development-team/" },
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/solutions/dedicated-development-team/",
    siteName: "SysStacks",
    images: [{ url: "/images/og-default.jpg" }],
    type: "website",
  },
};

export default function Page() {
  return <PageShell html={page.html} />;
}
