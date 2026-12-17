import { email } from "../homepage/contactInfo";
import Link from "next/link";
import { Contact, Reviews } from "../homepage/actions";
export default function Footer() {
  return (
    <footer className="bg-sage text-olive py-12 text-sm underline-offset-4 lg:min-h-[342px] [&_a:hover]:underline [&_nav>button:hover]:underline">
      <div className="mx-auto grid w-[90%] max-w-[1113px] gap-8 md:grid-cols-3">
        <div>
          <h2 className="text-forest mb-3 text-base font-bold">Multitâche</h2>
          <p className="max-w-[310px]">
            Plomberie, électricité, peinture et climatisation à Villard-Bonnot et dans tout le
            Grésivaudan.
          </p>
        </div>
        <div>
          <h2 className="text-forest mb-3 text-base font-bold">Contact</h2>Villard-Bonnot (38190)
          <br />
          <a href={`mailto:${email}`}>{email}</a>
        </div>
        <nav aria-label="Pied de page" className="flex flex-col items-start">
          <h2 className="text-forest mb-3 text-base font-bold">Navigation</h2>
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
