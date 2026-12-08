export function PageShell({ html }: { html: string }) {
  return (
    <main
      id="page-main"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
