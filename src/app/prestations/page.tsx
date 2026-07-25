import type { Metadata } from "next";
import Link from "next/link";
import { services } from "../../data";

export const metadata: Metadata = {
  title: "Services",
};

export default function PrestationsPage() {
  return (
    <main id="contenu">
      <section className="page-hero page-hero-services">
        <p className="eyebrow">Nos prestations</p>
        <div className="services-hero-heading">
          <h1>Nos domaines<br /><span>d’expertise.</span></h1>
          <span className="services-hero-mark" aria-hidden="true" />
        </div>
      </section>

      <nav className="anchor-nav" aria-label="Accès rapide aux prestations">
        {services.map((service) => (
          <a key={service.slug} href={`#${service.slug}`}>{service.shortTitle}</a>
        ))}
      </nav>

      <section className="service-details">
        {services.map((service, index) => (
          <article className="service-detail" id={service.slug} key={service.slug}>
            <div className="service-detail-title">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{service.shortTitle}</p>
              <h2>{service.title}</h2>
            </div>
            <div className="service-detail-copy">
              <p className="large-copy">{service.intro}</p>
              <p>{service.description}</p>
              <div className="approach-list">
                <p className="eyebrow">Notre approche</p>
                <ul>
                  {service.approach.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <Link className="text-link" href="/contact">
                Discutons de votre projet <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="method-band">
        <p className="eyebrow">La force de notre modèle</p>
        <h2>La puissance d’une agence.<br />La réactivité d’un indépendant.</h2>
        <p>
          En travaillant avec SYBA Agency, vous profitez d’une flexibilité totale et de coûts maîtrisés. Et si votre
          projet requiert des compétences hautement spécifiques — vidéo grand format ou développement complexe — nous
          mobilisons nos freelances partenaires de confiance en un clic pour vous offrir une solution clé en main.
        </p>
        <Link className="button button-dark" href="/contact">Discutons de votre projet <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  );
}
