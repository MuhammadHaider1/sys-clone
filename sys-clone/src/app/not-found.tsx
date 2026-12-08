import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Page not found — SysStacks",
};

const html = `
<section class="nf" id="hero">
  <div class="container">
    <div class="nf-copy">
      <span class="nf-mark" aria-hidden="true">404</span>
      <h1>That page isn't here.</h1>
      <p class="nf-sub">The link may be out of date, or the page may have moved. Use the menu above to pick up where you meant to be.</p>
      <div class="nf-actions">
        <a href="/" class="btn btn-primary">Back to home<svg class="arr" width="17" height="14" viewBox="0 0 17 14" fill="none" aria-hidden="true"><path d="M1 7h14m0 0-5.4-5.5M15 7l-5.4 5.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>
        <a href="/contact/" class="nf-ask">Tell us what you were looking for</a>
      </div>
    </div>
  </div>
</section>
`;

export default function NotFound() {
  return <PageShell html={html} />;
}
