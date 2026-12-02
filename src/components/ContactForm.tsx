"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";

const EMAIL = "conciergerie@palais-riads.ma";

type Field = "name" | "email" | "message";

const validate = (f: Field, v: string) => {
  if (!v.trim()) return f === "message" ? "Écrivez-nous quelques mots." : "Ce champ est requis.";
  if (f === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Cette adresse email semble incomplète.";
  return "";
};

/** No backend exists: the form validates, then opens the visitor's mail client pre-filled. */
export default function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", subject: "Demande de réservation", message: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sent, setSent] = useState(false);

  const onBlur = (f: Field) => setErrors((e) => ({ ...e, [f]: validate(f, values[f]) }));
  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k as Field]) setErrors((er) => ({ ...er, [k]: validate(k as Field, e.target.value) }));
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next: Partial<Record<Field, string>> = {};
    (["name", "email", "message"] as Field[]).forEach((f) => {
      const err = validate(f, values[f]);
      if (err) next[f] = err;
    });
    setErrors(next);
    const first = (Object.keys(next) as Field[])[0];
    if (first) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const body = `${values.message}\n\n${values.name}\n${values.email}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const label = "mb-2 block text-sm text-mist";
  const err = (f: Field) =>
    errors[f] ? (
      <p id={`${f}-err`} className="mt-2 text-sm text-[oklch(0.78_0.13_30)]">
        {errors[f]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>
            Nom complet
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={set("name")}
            onBlur={() => onBlur("name")}
            aria-invalid={!!errors.name || undefined}
            aria-describedby={errors.name ? "name-err" : undefined}
            className="field"
          />
          {err("name")}
        </div>
        <div>
          <label htmlFor="email" className={label}>
            Adresse email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={set("email")}
            onBlur={() => onBlur("email")}
            aria-invalid={!!errors.email || undefined}
            aria-describedby={errors.email ? "email-err" : undefined}
            className="field"
          />
          {err("email")}
        </div>
      </div>
      <div>
        <label htmlFor="subject" className={label}>
          Sujet
        </label>
        <select id="subject" name="subject" value={values.subject} onChange={set("subject")} className="field">
          <option>Demande de réservation</option>
          <option>Partenariat</option>
          <option>Presse</option>
          <option>Autre</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className={label}>
          Votre message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          value={values.message}
          onChange={set("message")}
          onBlur={() => onBlur("message")}
          aria-invalid={!!errors.message || undefined}
          aria-describedby={errors.message ? "message-err" : undefined}
          className="field resize-y"
        />
        {err("message")}
      </div>
      <button type="submit" className="btn btn-primary w-full md:w-auto">
        Envoyer le message
        <Icon name="arrowRight" size={18} className="btn-arrow" />
      </button>
      <p role="status" className="text-sm text-mist">
        {sent ? `Votre messagerie s'ouvre avec le message prêt à partir vers ${EMAIL}.` : ""}
      </p>
    </form>
  );
}
