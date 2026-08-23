import Link from "next/link";
import { sitePath } from "../lib/site-path";

const navigation = [
  ["Accueil", "/"],
  ["Services", "/prestations"],
  ["À propos", "/a-propos"],
  ["Portfolio", "/portfolio"],
  ["Contact", "/contact"],
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="SYBA Agency — Accueil">
        <span className="brand-mark" aria-hidden="true">
          <img src={sitePath("/assets/logo/symbole-syba-2026.png")} alt="" />
        </span>
        <span className="brand-name">
          <strong>SYBA</strong>
          <small>AGENCY</small>
        </span>
      </Link>

      <nav className="desktop-nav" aria-label="Navigation principale">
        {navigation.map(([label, href]) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
      </nav>

      <details className="mobile-menu">
        <summary aria-label="Ouvrir le menu">
          <span />
          <span />
        </summary>
        <nav aria-label="Navigation mobile">
          {navigation.map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
          <a href="mailto:syba.agency@gmail.com">syba.agency@gmail.com</a>
        </nav>
      </details>
    </header>
  );
}
