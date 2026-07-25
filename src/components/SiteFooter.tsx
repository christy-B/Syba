import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <div className="footer-brand">SYBA <span>AGENCY</span></div>
          <p>Révéler l’essence de votre marque, avec stratégie et esthétisme.</p>
        </div>
        <div>
          <p className="footer-label">Navigation</p>
          <Link href="/prestations">Services</Link>
          <Link href="/a-propos">À propos</Link>
          <Link href="/portfolio">Portfolio</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <p className="footer-label">Contact</p>
          <a href="mailto:syba.agency@gmail.com">syba.agency@gmail.com</a>
          <a href="tel:+33635270105">06 35 27 01 05</a>
          <p>3 Rue Paul Langevin<br />93430 Villetaneuse</p>
        </div>
        <div>
          <p className="footer-label">Informations</p>
          <Link href="/mentions-legales">Mentions légales</Link>
          <Link href="/confidentialite">Confidentialité</Link>
          <Link href="/cookies">Gestion des cookies</Link>
          <Link href="/cgv">CGV</Link>
        </div>
      </div>
    </footer>
  );
}
