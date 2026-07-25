import type { Metadata } from "next";
import Link from "next/link";
import { sitePath } from "../../lib/site-path";

export const metadata: Metadata = {
  title: "À propos",
};

export default function AboutPage() {
  return (
    <main id="contenu">
      <section className="page-hero about-hero">
        <p className="eyebrow">À propos de SYBA Agency</p>
        <h1>Révéler l’essence de votre marque,<span>avec stratégie et esthétisme.</span></h1>
      </section>

      <section className="founder-section">
        <div className="founder-logo" aria-hidden="true">
          <img src={sitePath("/assets/logo/1 - Logo final Syba Principale.png")} alt="" />
        </div>
        <div className="founder-copy">
          <p className="eyebrow">Qui se cache derrière SYBA Agency ?</p>
          <p className="large-copy">
            Fondée à Villetaneuse par un esprit passionné de design et de pragmatisme commercial, SYBA Agency est née
            d’un constat simple : trop d’entreprises talentueuses manquent de visibilité ou de cohérence graphique.
          </p>
          <p>
            En tant que structure agile, nous avons choisi de nous positionner comme le co-pilote stratégique de nos partenaires.
            Ici, pas de barrières ni de jargon inutile. Nous parlons de croissance, de conversion, de design et de
            résultats concrets avec une transparence totale.
          </p>
        </div>
      </section>

      <section className="values-section">
        <div className="section-heading">
          <div><p className="eyebrow">Notre ADN</p><h2>Les 3 piliers fondateurs</h2></div>
        </div>
        <div className="value-grid">
          <article><h3>Pragmatisme</h3><p>Nous ne créons pas des supports simplement « pour faire joli ». Chaque design, chaque mot-clé et chaque action répond à un objectif business précis : vous faire grandir.</p></article>
          <article><h3>Proximité &amp; Clarté</h3><p>Un seul interlocuteur dédié, des échanges fluides — en Île-de-France ou à distance — et des explications simples, sans fioritures techniques.</p></article>
          <article><h3>Esthétisme Haute Précision</h3><p>Nous façonnons votre identité visuelle et votre présence digitale pour qu’elles inspirent confiance et reflètent fidèlement votre professionnalisme.</p></article>
        </div>
      </section>

      <section className="mission-grid">
        <article><p className="eyebrow eyebrow-light">Notre mission</p><h2>Rendre la communication d’impact accessible à toutes les entreprises qui font bouger les lignes.</h2></article>
        <article><p className="eyebrow">Notre vision</p><h2>Propulser la visibilité des entrepreneurs en traduisant leur expertise en un univers de marque unique, authentique et performant.</h2></article>
      </section>

      <section className="section value-words">
        <p className="eyebrow">Nos valeurs</p>
        <div><span>Pragmatisme</span><span>Clarté</span><span>Proximité</span><span>Audace créative</span></div>
        <Link className="button button-dark" href="/contact">Prendre un rendez-vous gratuit (15 min) <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  );
}
