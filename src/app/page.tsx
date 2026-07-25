import Link from "next/link";
import { featuredProjects, services, testimonials } from "../data";
import { sitePath } from "../lib/site-path";

export default function Home() {
  return (
    <main id="contenu">
      <section className="hero">
        <div className="hero-frame">
          <div className="hero-main">
            <div className="hero-copy">
              <h1>
                Allier <span>stratégie,</span><br />
                <span>créativité</span> et performance pour créer les outils qui font évoluer votre marque.
              </h1>
              <Link className="button button-dark" href="/contact">
                Discutons de votre projet <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="hero-aside">
              <div className="hero-emblem" aria-hidden="true">
                <img src={sitePath("/assets/logo/3 - Symbole du logo SYBA.png")} alt="" />
              </div>
              <p className="hero-intro">
                SYBA Agency conçoit des stratégies de communication sur-mesure et des identités visuelles fortes pour
                marquer les esprits et engager votre audience.
              </p>
              <div className="hero-actions">
                <Link className="text-link" href="/portfolio">
                  Découvrir nos réalisations <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
          <div className="hero-baseline" aria-label="Créativité, stratégie digitale, design">
            <span>Créativité</span>
            <span>Stratégie digitale</span>
            <span>Design</span>
          </div>
        </div>
      </section>

      <section className="manifesto-band" aria-label="Manifeste">
        <p>Parce que chaque marque a une histoire unique à raconter.</p>
      </section>

      <section className="section expertise-preview">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Nos domaines d’expertise</p>
            <h2>Le partenaire de votre croissance.</h2>
          </div>
          <p>
            Chez SYBA Agency, nous fusionnons créativité, stratégie digitale et design pour transformer vos idées en
            succès mesurables. Nous ne sommes pas juste un prestataire, nous sommes le partenaire de votre croissance.
          </p>
        </div>
        <div className="service-list">
          {services.map((service) => (
            <Link className="service-line" href={`/prestations#${service.slug}`} key={service.slug}>
              <span className="service-tag">{service.shortTitle}</span>
              <strong>{service.title}</strong>
              <p>{service.intro}</p>
              <span className="service-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="work-preview">
        <div className="work-heading">
          <p className="eyebrow eyebrow-light">Portfolio</p>
          <h2>Nos réalisations</h2>
          <Link className="button button-light" href="/portfolio">
            Voir tout le portfolio <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="work-grid">
          {featuredProjects.map((project, index) => (
            <figure className={`work-card work-card-${index + 1}`} key={project.image}>
              <img
                src={sitePath(`/assets/portfolio/${project.image}`)}
                alt="SLAEB"
              />
            </figure>
          ))}
        </div>
      </section>

      <section className="section about-preview">
        <div className="about-statement">
          <p className="eyebrow">Le manifeste de l’agence</p>
          <h2>Révéler l’essence de votre marque, avec stratégie et esthétisme.</h2>
        </div>
        <div className="about-copy">
          <p className="large-copy">
            Chez SYBA Agency, nous croyons qu’une communication d’impact ne doit pas être un luxe réservé aux géants
            de l’industrie. Les indépendants, TPE, artisans et PME débordent d’expertise et de passion. Notre mission ?
            Traduire ce savoir-faire unique en un univers de marque d’exception, aussi performant qu’esthétique.
          </p>
          <div className="pillars">
            <article><h3>Pragmatisme</h3><p>Le sens du résultat.</p></article>
            <article><h3>Clarté</h3><p>Zéro jargon.</p></article>
            <article><h3>Proximité</h3><p>L’esprit de partenariat.</p></article>
          </div>
          <Link className="text-link" href="/a-propos">À propos <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="metrics" aria-label="Chiffres clés">
        <p>Quelques<br />chiffres clés</p>
        <div><strong>+50</strong><span>projets livrés</span></div>
        <div><strong>100%</strong><span>de clients satisfaits</span></div>
        <div><strong>+200%</strong><span>d’engagement moyen pour nos clients</span></div>
      </section>

      <section className="section testimonials">
        <div className="section-heading section-heading-tight">
          <div><p className="eyebrow">Témoignages clients</p><h2>Ils nous font confiance</h2></div>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((testimonial) => (
            <blockquote key={testimonial.author}>
              <span className="quote-mark" aria-hidden="true">“</span>
              <p>{testimonial.quote}</p>
              <footer><strong>{testimonial.author}</strong><span>{testimonial.role}</span></footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="project-outro">
        <p className="eyebrow">Prêt à faire décoller votre communication ?</p>
        <h2>Qu’il s’agisse d’une création de site, d’un logo ou d’une stratégie globale, nous avons les idées qu’il vous faut.</h2>
        <Link className="button button-dark" href="/contact">Prendre un rendez-vous gratuit (15 min) <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  );
}
