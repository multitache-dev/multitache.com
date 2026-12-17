import { email } from "../homepage/contactInfo";
import Link from "next/link";
import { Contact, Reviews } from "../homepage/actions";
export default function Footer() {
  return (
    <footer className="bg-[#bbcda8] py-12 text-sm lg:min-h-[342px]">
      <div className="wrap grid gap-8 md:grid-cols-3">
        <div>
          <h2>Multitâche</h2>
          <p className="max-w-[310px]">
            Plomberie, électricité, peinture et climatisation à Villard-Bonnot et dans tout le
            Grésivaudan.
          </p>
        </div>
        <div>
          <h2>Contact</h2>Villard-Bonnot (38190)
          <br />
          <a href={`mailto:${email}`}>{email}</a>
        </div>
        <nav aria-label="Pied de page" className="flex flex-col items-start">
          <h2>Navigation</h2>
          <a href="#renovations">Nos services</a>
          <Reviews label="Avis clients" />
          <Contact quote label="Demande de devis" className="hover:underline" />
          <a href="#contact">Contact</a>
          <Link href="/keystatic">Espace admin</Link>
        </nav>
      </div>
      <p className="mt-16 text-center text-xs">
        © 2026 Multitâche — Entreprise de rénovation tous corps d’état
      </p>
    </footer>
  );
}
