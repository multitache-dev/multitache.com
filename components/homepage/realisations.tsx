const projects = [
  [
    "Cuisine ouverte — Brignoud",
    "Dépose de l’ancienne cuisine, reprise complète de la plomberie et de l’électricité, peinture et pose du plan de travail. 9 jours de chantier.",
    20.3,
  ],
  [
    "Séjour 45 m² — Froges",
    "Rebouchage, ponçage et deux couches sur murs et plafond, plinthes laquées. Un séjour beaucoup plus lumineux en 4 jours.",
    50.075,
  ],
  [
    "Clim réversible — Le Versoud",
    "Pose d’une unité extérieure et de deux splits, mise en service et réglages. Confort été comme hiver, sans surconsommation.",
    79.7,
  ],
] as const;
export default function Realisations() {
  return (
    <section id="realisations" className="wrap pt-11 pb-20">
      <div className="rounded-[32px] bg-[#bbcda8] p-6 shadow-lg lg:min-h-[526px] lg:p-10">
        <h2 className="text-3xl font-bold md:text-[32px]">Nos dernières réalisations</h2>
        <p className="mt-1 text-[#49563f]">Trois chantiers récents, expliqués en deux lignes.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {projects.map(([title, description, x]) => (
            <article key={title}>
              <div
                className="photo aspect-[328/245] rounded-[29px]"
                style={{ backgroundSize: "460.96% 1462.86%", backgroundPosition: `${x}% 70.964%` }}
              />
              <h3 className="mt-4 font-bold">{title}</h3>
              <p className="mt-2 text-sm text-[#49563f]">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
