import type { Metadata } from "next";
import { LegalPdfPage } from "../../components/LegalPdfPage";

export const metadata: Metadata = { title: "Politique de confidentialité" };

export default function ConfidentialitePage() {
  return <LegalPdfPage title="Politique de confidentialité" source="/documents/politique-confidentialite.pdf" />;
}
