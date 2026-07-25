import { sitePath } from "../lib/site-path";

export function LegalPdfPage({ title, source }: { title: string; source: string }) {
  const documentPath = sitePath(source);

  return (
    <main id="contenu" className="legal-document">
      <object data={documentPath} type="application/pdf" aria-label={title}>
        <a href={documentPath}>{title}</a>
      </object>
    </main>
  );
}
