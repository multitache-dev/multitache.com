import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "./button";
import { email } from "../homepage/contactInfo";

export function PendingPage({
  title,
  contact = false,
  catalogue = false,
}: {
  title: string;
  contact?: boolean;
  catalogue?: boolean;
}) {
  return (
    <section className="mx-auto flex min-h-[55svh] max-w-3xl flex-col items-center justify-center gap-6 px-5 py-16 text-center">
      <h1 className="text-pine text-4xl font-bold tracking-tight md:text-5xl">{title}</h1>
      <p className="text-leaf text-lg">Cette page est en préparation.</p>
      {contact && (
        <a
          className="text-step-blue-ink text-lg underline underline-offset-4"
          href={`mailto:${email}`}
        >
          {email}
        </a>
      )}
      {catalogue && (
        <Link className="text-step-blue-ink underline underline-offset-4" href="/realisations">
          Nos réalisations
        </Link>
      )}
      <Link href="/" className={buttonVariants({ variant: "sage", size: "touch" })}>
        <ArrowLeft />
        Retour à l’accueil
      </Link>
    </section>
  );
}
