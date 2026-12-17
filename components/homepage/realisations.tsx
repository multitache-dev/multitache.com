import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/catalogue/projects";

// Exemples de la maquette, en attendant les fiches définitives du catalogue.
const projects = [
  [
    "Cuisine ouverte — Brignoud",
    "Dépose de l’ancienne cuisine, reprise complète de la plomberie et de l’électricité, peinture et pose du plan de travail. 9 jours de chantier.",
    "bg-size-[460.96%_1462.86%] bg-position-[20.3%_70.964%]",
  ],
  [
    "Séjour 45 m² — Froges",
    "Rebouchage, ponçage et deux couches sur murs et plafond, plinthes laquées. Un séjour beaucoup plus lumineux en 4 jours.",
    "bg-size-[460.96%_1462.86%] bg-position-[50.075%_70.964%]",
  ],
  [
    "Clim réversible — Le Versoud",
    "Pose d’une unité extérieure et de deux splits, mise en service et réglages. Confort été comme hiver, sans surconsommation.",
    "bg-size-[460.96%_1462.86%] bg-position-[79.7%_70.964%]",
  ],
] as const;
export default function Realisations() {
  return (
    <section className="mx-auto w-[90%] max-w-[1113px] py-8 lg:pt-11 lg:pb-20">
      <div className="bg-sage shadow-projects rounded-[32px] p-5 sm:p-7 lg:min-h-[526px] lg:p-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-3xl font-bold md:text-[32px]">Nos dernières réalisations</h2>
            <p className="text-pine mt-1">Trois chantiers dans le Grésivaudan.</p>
          </div>
          <Link
            className="flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4"
            href="/realisations"
          >
            Toutes nos réalisations <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-6 grid gap-7 md:mt-8 md:grid-cols-3 md:gap-6">
          {projects.map(([title, description, crop]) => (
            <ProjectCard
              key={title}
              title={title}
              description={description}
              href="/realisations"
              photo={
                <div
                  className={`absolute inset-0 bg-[url('/accueil/photos.png')] bg-no-repeat ${crop}`}
                />
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
