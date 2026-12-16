"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";

type Category = "Plomberie" | "Menuiserie" | "Électricité" | "Peinture" | "Climatisation";

interface ServiceItem {
  id: string;
  title: string;
  category: Category;
  imageSrc: string;
  description: string;
}

const CATEGORIES: Category[] = [
  "Plomberie",
  "Menuiserie",
  "Électricité",
  "Peinture",
  "Climatisation",
];

const SERVICES: ServiceItem[] = [
  {
    id: "plomberie",
    title: "Rénovation de salle de bain",
    category: "Plomberie",
    imageSrc: "/images/Douche 2.jpg",
    description:
      "Création de douches à l'italienne, pose de meubles vasques et installation complète de vos équipements sanitaires.",
  },
  {
    id: "menuiserie",
    title: "Agencement & menuiserie",
    category: "Menuiserie",
    imageSrc: "/images/Finition murale (habillage bois).jpg",
    description:
      "Pose de parquets massifs, habillages muraux en tasseaux de bois, fenêtres isolantes et escaliers sur-mesure.",
  },
  {
    id: "electricite",
    title: "Installation électrique",
    category: "Électricité",
    imageSrc: "/images/Tableau 2.jpg",
    description:
      "Mise aux normes NF C 15-100, remplacement de tableaux électriques, câblage complet et éclairages LED.",
  },
  {
    id: "peinture",
    title: "Peinture & finitions",
    category: "Peinture",
    imageSrc: "/images/Peinture.jpg",
    description:
      "Préparation des supports, ratissage, cloisons placoplâtre, carrelage grand format et peintures intérieures soignées.",
  },
  {
    id: "climatisation",
    title: "Climatisation & PAC",
    category: "Climatisation",
    imageSrc: "/images/Pompe à chaleur Air-Eau.jpg",
    description:
      "Installation de climatiseurs réversibles et pompes à chaleur Air-Air / Air-Eau pour un confort optimal toute l'année.",
  },
];

export default function ServicesContent() {
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);

  const toggleCategory = (cat: Category) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat],
    );
  };

  const resetFilters = () => {
    setSearch("");
    setSelectedCategories([]);
  };

  const filteredServices = useMemo(() => {
    const query = search.trim().toLowerCase();
    return SERVICES.filter((item) => {
      const matchesCategory =
        selectedCategories.length === 0 || selectedCategories.includes(item.category);
      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategories]);

  return (
    <div className="flex flex-col items-start gap-8 lg:flex-row">
      {/* ── Sidebar Filtres ── */}
      <aside className="flex w-full shrink-0 flex-col gap-6 rounded-[20px] border border-[#d4dbcc] bg-[#f7f9f4] px-5 py-6 lg:w-[280px]">
        {/* En-tête des filtres */}
        <div className="flex items-center justify-between leading-[1.4]">
          <h2 className="text-2xl font-bold text-[#334029]">Filtres</h2>
          <button
            type="button"
            onClick={resetFilters}
            className="cursor-pointer text-[15px] font-semibold text-[#38619e] hover:underline"
          >
            Réinitialiser
          </button>
        </div>

        {/* Recherche par nom */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="service-search"
            className="text-[17px] leading-[1.4] font-semibold text-[#334029]"
          >
            Rechercher par nom
          </label>
          <input
            id="service-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Nom du service…"
            className="h-[52px] w-full rounded-[10px] border border-[#99a88c] bg-white px-3.5 text-[17px] text-[#334029] placeholder:text-[#5c6654] focus:border-[#3e71b7] focus:outline-none"
          />
        </div>

        <div className="h-px w-full bg-[#d4dbcc]" />

        {/* Catégories — sélection multiple */}
        <div className="flex flex-col gap-2">
          <span className="text-[18px] leading-[1.4] font-semibold text-[#334029]">Catégorie</span>
          <div className="flex flex-col">
            {CATEGORIES.map((cat) => {
              const checked = selectedCategories.includes(cat);
              return (
                <label
                  key={cat}
                  className="flex h-12 cursor-pointer items-center gap-3 select-none"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleCategory(cat)}
                    className="sr-only"
                  />
                  <span
                    className={`flex size-[22px] shrink-0 items-center justify-center rounded-[4px] border-[1.5px] transition-colors ${
                      checked
                        ? "border-[#3e71b7] bg-[#3e71b7] text-white"
                        : "border-[#75856b] bg-white"
                    }`}
                  >
                    {checked && <Check size={14} strokeWidth={3} />}
                  </span>
                  <span className="text-[18px] leading-[1.4] text-[#334029]">{cat}</span>
                </label>
              );
            })}
          </div>
        </div>
      </aside>

      {/* ── Résultats ── */}
      <div className="flex w-full min-w-0 flex-1 flex-col gap-5">
        <p className="text-[22px] leading-[1.4] font-semibold text-[#334029]">
          {filteredServices.length}{" "}
          {filteredServices.length > 1 ? "services et réalisations" : "service et réalisation"}
        </p>

        {filteredServices.length === 0 ? (
          <div className="rounded-[20px] border border-[#d4dbcc] bg-[#f7f9f4] p-10 text-center">
            <p className="mb-3 text-lg font-medium text-[#334029]">
              Aucun service ne correspond à votre recherche.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="cursor-pointer font-semibold text-[#38619e] hover:underline"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredServices.map((item) => (
              <article
                key={item.id}
                className="flex flex-col gap-4 rounded-[20px] bg-white p-[18px] shadow-[0px_6px_14px_0px_#4d66401f]"
              >
                <h3 className="text-[24px] leading-[1.3] font-bold text-[#334029] sm:text-[26px]">
                  {item.title}
                </h3>

                <div className="relative h-[208px] w-full shrink-0 overflow-hidden rounded-[14px] bg-neutral-100">
                  <Image
                    src={item.imageSrc}
                    alt={item.title}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                </div>

                <p className="flex-1 text-[17px] leading-[1.4] text-black sm:text-[18px]">
                  {item.description}
                </p>

                <Link
                  href="/#contact"
                  className="inline-flex h-[48px] items-center justify-center self-start rounded-[26px] bg-[#3e71b7] px-7 text-[18px] font-semibold text-white transition-colors hover:bg-[#315d99]"
                >
                  En savoir +
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
