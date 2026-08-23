"use client";

import { useState, type FormEvent } from "react";

const MAKE_WEBHOOK_URL = "https://hook.eu1.make.com/6avmoi3acgsglt1p29oiwv75ncomyy81";

type SubmissionStatus = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<SubmissionStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = new URLSearchParams({
      nom: String(data.get("nom") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      telephone: String(data.get("telephone") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    });

    setStatus("submitting");

    try {
      const response = await fetch(MAKE_WEBHOOK_URL, {
        method: "POST",
        body: payload,
      });

      if (!response.ok) {
        throw new Error(`Le webhook a répondu avec le statut ${response.status}.`);
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} aria-busy={status === "submitting"}>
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

      <button className="button button-dark" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Envoi en cours…" : "Discutons de votre projet"}{" "}
        <span aria-hidden="true">↗</span>
      </button>

      {status === "success" && (
        <p className="form-feedback-success" role="status">Votre message a bien été envoyé.</p>
      )}
      {status === "error" && (
        <p className="form-feedback-error" role="alert">
          L’envoi a échoué. Veuillez réessayer dans quelques instants.
        </p>
      )}
    </form>
  );
}
