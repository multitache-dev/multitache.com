"use client";
import { pill } from "components/ui/pill";
import { useRef, type ReactNode } from "react";

import { email } from "./contactInfo";

const fieldClass =
  "mt-1 block w-full rounded-[8px] border border-olive p-2 focus:outline-brand-blue";

export function Popup({
  label,
  title,
  children,
  className,
}: {
  label: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className={className}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        {label}
      </button>
      <dialog
        ref={dialog}
        aria-label={title}
        className="text-forest fixed m-auto w-[min(92vw,480px)] rounded-3xl bg-white p-7 text-left text-base font-normal shadow-xl backdrop:bg-black/50"
      >
        <form method="dialog" className="float-right">
          <button aria-label="Fermer" className="px-2 text-2xl">
            ×
          </button>
        </form>
        <h2 className="mb-5 text-2xl font-bold">{title}</h2>
        <div
          onClickCapture={(event) => {
            if (event.target instanceof HTMLAnchorElement && event.target.hash)
              dialog.current?.close();
          }}
        >
          {children}
        </div>
      </dialog>
    </>
  );
}

export function Reviews({ label, className }: { label: string; className?: string }) {
  return (
    <Popup label={label} title="Avis clients" className={className}>
      <p>
        Vous nous avez confié des travaux ? Partagez votre expérience avec notre équipe par e-mail.
      </p>
      <a
        className={pill({ className: "mt-5" })}
        href={`mailto:${email}?subject=Avis%20sur%20mon%20chantier`}
      >
        Écrire à Multitâche
      </a>
    </Popup>
  );
}

export function Contact({
  quote = false,
  label,
  className,
}: {
  quote?: boolean;
  label: string;
  className: string;
}) {
  const title = quote ? "Demande de devis" : "Nous contacter";
  return (
    <Popup label={label} title={title} className={className}>
      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const field = (key: string) => {
            const value = data.get(key);
            return typeof value === "string" ? value : "";
          };
          const body = `${field("message")}\n\n${field("name")} — ${field("city")}\n${field("phone")}`;
          window.location.href = `mailto:${email}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
        }}
      >
        <label>
          Nom
          <input className={fieldClass} required name="name" autoComplete="name" />
        </label>
        <label>
          Commune du chantier
          <input className={fieldClass} required name="city" autoComplete="address-level2" />
        </label>
        <label>
          Téléphone (facultatif)
          <input className={fieldClass} type="tel" name="phone" autoComplete="tel" />
        </label>
        <label>
          Votre projet
          <textarea className={fieldClass} required name="message" rows={4} maxLength={1000} />
        </label>
        <p className="text-sm">Votre messagerie s’ouvrira pour envoyer votre demande à {email}.</p>
        <button className={pill()}>Préparer l’e-mail</button>
      </form>
    </Popup>
  );
}
