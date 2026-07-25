import type { Metadata } from "next";
import { LegalPdfPage } from "../../components/LegalPdfPage";

export const metadata: Metadata = { title: "Mentions légales" };

export default function MentionsLegalesPage() {
  return <LegalPdfPage title="Mentions légales" source="/documents/mentions-legales.pdf" />;
}
