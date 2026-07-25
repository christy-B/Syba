import type { Metadata } from "next";
import ContactForm from "../../components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <main id="contenu" className="contact-page">
      <section className="contact-intro">
        <p className="eyebrow eyebrow-light">Contact</p>
        <h1>Prêt à faire décoller<br />votre communication ?</h1>
        <p>
          Qu’il s’agisse d’une création de site, d’un logo ou d’une stratégie globale, nous avons les idées qu’il vous faut.
        </p>
        <div className="contact-details">
          <a href="mailto:syba.agency@gmail.com">syba.agency@gmail.com</a>
          <a href="tel:+33635270105">06 35 27 01 05</a>
          <p>3 Rue Paul Langevin<br />93430 Villetaneuse</p>
        </div>
      </section>

      <section className="contact-form-wrap">
        <p className="eyebrow">Contact</p>
        <h2>Discutons de votre projet</h2>
        <ContactForm />
      </section>
    </main>
  );
}
