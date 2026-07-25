"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Choice = "accepted" | "refused";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setVisible(!window.localStorage.getItem("syba-cookie-choice"));
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  function choose(choice: Choice) {
    window.localStorage.setItem("syba-cookie-choice", choice);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside className="cookie-banner" aria-label="Gestion des cookies">
      <div>
        <p className="cookie-title">Gestion des cookies</p>
        <p>
          Notre site utilise deux types de cookies : les cookies techniques et nécessaires et les cookies de mesure
          d’audience Google Analytics. <Link href="/cookies">Gestion des cookies</Link>
        </p>
      </div>
      <div className="cookie-actions">
        <button type="button" className="button button-ghost" onClick={() => choose("refused")}>
          Tout refuser
        </button>
        <button type="button" className="button button-dark" onClick={() => choose("accepted")}>
          Tout accepter
        </button>
      </div>
    </aside>
  );
}
