"use client";

import type { FormEvent } from "react";

export default function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const name = String(data.get("nom") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("telephone") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const body = [
      `Nom : ${name}`,
      `E-mail : ${email}`,
      phone ? `Téléphone : ${phone}` : "",
      "",
      message,
    ]
      .filter((line) => line !== "")
      .join("\n");

    window.location.href = `mailto:syba.agency@gmail.com?subject=${encodeURIComponent(
      "Discutons de votre projet",
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Nom
          <input name="nom" type="text" autoComplete="name" required />
        </label>
        <label>
          E-mail
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>

      <label>
        Téléphone
        <input name="telephone" type="tel" autoComplete="tel" />
      </label>

      <label>
        Message
        <textarea name="message" rows={6} required />
      </label>

      <button className="button button-dark" type="submit">
        Discutons de votre projet <span aria-hidden="true">↗</span>
      </button>
    </form>
  );
}
