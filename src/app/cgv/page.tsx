import type { Metadata } from "next";
import { LegalPdfPage } from "../../components/LegalPdfPage";

export const metadata: Metadata = { title: "Conditions générales de vente" };

export default function CgvPage() {
  return <LegalPdfPage title="Conditions générales de vente" source="/documents/cgv.pdf" />;
}
