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
    <section id="realisations" className="mx-auto w-[90%] max-w-[1113px] pt-11 pb-20">
      <div className="bg-sage shadow-projects rounded-[32px] p-6 lg:min-h-[526px] lg:p-10">
        <h2 className="text-3xl font-bold md:text-[32px]">Nos dernières réalisations</h2>
        <p className="text-olive mt-1">Trois chantiers récents, expliqués en deux lignes.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {projects.map(([title, description, crop]) => (
            <article key={title}>
              <div
                className={`aspect-[328/245] rounded-[29px] bg-[url('/accueil/photos.png')] bg-no-repeat ${crop}`}
              />
              <h3 className="mt-4 font-bold">{title}</h3>
              <p className="text-olive mt-2 text-[15px]">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
