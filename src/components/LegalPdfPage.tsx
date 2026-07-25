export function LegalPdfPage({ title, source }: { title: string; source: string }) {
  return (
    <main id="contenu" className="legal-document">
      <object data={source} type="application/pdf" aria-label={title}>
        <a href={source}>{title}</a>
      </object>
    </main>
  );
}
