"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./logo";
import { Popup, Reviews } from "../homepage/actions";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="flex min-h-[74px] flex-wrap items-center justify-between gap-2 bg-[#bbcda8] px-[2%] py-3 max-lg:px-4">
      <Link href="/">
        <Logo />
      </Link>
      <nav
        id="navigation"
        aria-label="Navigation principale"
        className={`${open ? "flex" : "hidden"} order-last w-full flex-col items-start gap-5 py-3 lg:order-none lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-[2.4vw] lg:py-0 xl:text-xl`}
      >
        <Link href="/" aria-current="page">
          Accueil
        </Link>
        <a href="#renovations" onClick={() => setOpen(false)}>
          Services & réalisations
        </a>
        <Reviews label="Avis" />
        <Popup label="Bons plans" title="Les bons plans d’Antoine">
          <p>
            Pour préparer votre devis, prenez les mesures de la pièce et quelques photos des
            installations existantes. Indiquez ce que vous souhaitez conserver et ce qui doit
            changer.
          </p>
        </Popup>
        <a href="#about" onClick={() => setOpen(false)}>
          Qui sommes-nous
        </a>
      </nav>
      <a
        href="#contact"
        onClick={() => setOpen(false)}
        className="pill yellow ml-auto min-h-10 px-4 lg:ml-0 lg:w-[121px]"
      >
        Contact
      </a>
      <button
        className="p-2 lg:hidden"
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        aria-controls="navigation"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
