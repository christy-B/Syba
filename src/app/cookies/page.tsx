import type { Metadata } from "next";
import { LegalPdfPage } from "../../components/LegalPdfPage";

export const metadata: Metadata = { title: "Gestion des cookies" };

export default function CookiesPage() {
  return <LegalPdfPage title="Gestion des cookies" source="/documents/gestion-cookies.pdf" />;
}
