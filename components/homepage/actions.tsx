"use client";
import { useId, type ReactNode } from "react";
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "../ui/dialog";
import { Button, buttonVariants } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { email } from "./contactInfo";

const fieldClass =
  "mt-1 min-h-12 border-olive text-base md:text-base focus-visible:ring-brand-blue/30";
export function Popup({
  label,
  title,
  children,
  className,
  icon,
}: {
  label: string;
  title: string;
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
}) {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="ghost" className={className} aria-label={label} />}>
        {icon ?? label}
      </DialogTrigger>
      <DialogContent className="font-outfit text-forest max-h-[92dvh] overflow-y-auto overscroll-contain rounded-3xl p-5 text-base sm:max-w-md sm:p-7">
        <DialogTitle className="pr-10 text-2xl leading-tight font-bold">{title}</DialogTitle>
        {children}
      </DialogContent>
    </Dialog>
  );
}
export function Reviews({ label, className }: { label: string; className?: string }) {
  return (
    <Popup label={label} title="Avis clients" className={className}>
      <p>
        Vous nous avez confié des travaux ? Partagez votre expérience avec notre équipe par e-mail.
      </p>
      <a
        className={buttonVariants({ variant: "ocean", size: "touch", className: "mt-5" })}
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
      <ContactForm title={title} />
    </Popup>
  );
}

export function ContactForm({ title = "Nous contacter" }: { title?: string }) {
  const id = useId();
  return (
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
      <label htmlFor={`${id}-name`}>
        Nom
        <Input className={fieldClass} required id={`${id}-name`} name="name" autoComplete="name" />
      </label>
      <label htmlFor={`${id}-city`}>
        Commune du chantier
        <Input
          className={fieldClass}
          required
          id={`${id}-city`}
          name="city"
          autoComplete="address-level2"
        />
      </label>
      <label htmlFor={`${id}-phone`}>
        Téléphone (facultatif)
        <Input
          className={fieldClass}
          type="tel"
          id={`${id}-phone`}
          name="phone"
          autoComplete="tel"
        />
      </label>
      <label htmlFor={`${id}-message`}>
        Votre projet
        <Textarea
          className={fieldClass}
          required
          id={`${id}-message`}
          name="message"
          rows={4}
          maxLength={1000}
        />
      </label>
      <p className="text-sm">Votre messagerie s’ouvrira pour envoyer votre demande à {email}.</p>
      <Button type="submit" variant="ocean" size="touch">
        Préparer l’e-mail
      </Button>
    </form>
  );
}
