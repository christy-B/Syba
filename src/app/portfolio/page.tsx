import type { Metadata } from "next";
import Link from "next/link";
import { sitePath } from "../../lib/site-path";

export const metadata: Metadata = {
  title: "Portfolio",
};

const socialVisuals = [
  "0f1d2e06-0938-4b0f-a5c0-a9fca0036356.JPG",
  "3058dfb0-0b51-4c45-a30c-8f1154f145e4.JPG",
  "72d03303-6450-48f9-bb3a-97a1a7e0d2cf.JPG",
  "758dca4e-f53c-4c26-8517-7747701866f1.JPG",
  "7ade40fd-c498-4d7f-9e46-b81c8aad609a.JPG",
  "IMG_2748.jpg", "IMG_2749.jpg", "IMG_2750.jpg", "IMG_2751.jpg", "IMG_2752.jpg", "IMG_2753.jpg",
  "IMG_2754.jpg", "IMG_2755.jpg", "IMG_2756.jpg", "IMG_2757.jpg", "IMG_2758.jpg",
];

export default function PortfolioPage() {
  return (
    <main id="contenu">
      <section className="page-hero portfolio-hero">
        <p className="eyebrow">Portfolio</p>
        <h1>Nos <span>réalisations.</span></h1>
      </section>

      <section className="case-intro">
        <div><h2>SLAEB</h2></div>
        <blockquote>
          <p>« Le nouveau site web et la stratégie sur les réseaux sociaux ont doublé nos demandes de devis en trois mois. »</p>
          <footer><strong>Steeve</strong><span>Directeur de SLAEB</span></footer>
        </blockquote>
      </section>

      <section className="portfolio-story" aria-label="SLAEB">
        <header className="portfolio-chapter">
          <div><h2>Site internet</h2></div>
        </header>

        <figure className="portfolio-feature">
          <img src={sitePath("/assets/portfolio/9a5c67a7-c55e-464c-91ac-98f84b0b5dca.JPG")} alt="SLAEB" />
        </figure>

        <div className="portfolio-pair">
          <figure><img src={sitePath("/assets/portfolio/4369bad1-e747-4414-b4e6-1045e8905a2f.JPG")} alt="" /></figure>
          <figure><img src={sitePath("/assets/portfolio/891de8f6-8311-4942-a927-85a2b3e2d42e.JPG")} alt="" /></figure>
        </div>

        <header className="portfolio-chapter">
          <div><h2>Réseaux sociaux</h2></div>
        </header>

        <div className="portfolio-social-grid">
          {socialVisuals.map((image) => (
            <figure key={image}>
              <img src={sitePath(`/assets/portfolio/${image}`)} alt="" loading="lazy" />
            </figure>
          ))}
        </div>

        <div className="portfolio-pair">
          <figure>
            <img src={sitePath("/assets/portfolio/black-friday-pack-impact-1.png")} alt="" loading="lazy" />
          </figure>
          <figure>
            <img src={sitePath("/assets/portfolio/black-friday-pack-impact-2.png")} alt="" loading="lazy" />
          </figure>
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
