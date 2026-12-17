import { Popup } from "./actions";

const trades = [
  [
    "Plomberie & salle de bains",
    "Installation de sanitaires, rénovation de douches et reprise des réseaux d’eau.",
    16.01,
  ],
  [
    "Électricité & mise aux normes",
    "Rénovation du tableau, des prises et des circuits électriques.",
    38.71,
  ],
  [
    "Peinture & finitions",
    "Préparation des supports, peinture des murs, des plafonds et des boiseries.",
    61.43,
  ],
  [
    "Climatisation & pompe à chaleur",
    "Pose et mise en service de climatiseurs réversibles et de pompes à chaleur.",
    84.01,
  ],
] as const;

export default function Renovations() {
  return (
    <section id="renovations" className="wrap py-16 lg:pt-[75px] lg:pb-[92px]">
      <h2 className="headline">Nos rénovations</h2>
      <p className="mt-2 max-w-[590px] text-[#616b54] md:text-lg">
        Quatre grandes familles de travaux. Choisissez la vôtre pour découvrir les prestations et
        les chantiers déjà réalisés.
      </p>
      <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {trades.map(([title, description, x], i) => (
          <article
            key={title}
            className="photo mx-auto flex aspect-[3/4] w-full max-w-[340px] flex-col items-start justify-between rounded-[28px] px-4 pt-5 pb-3"
            style={{
              backgroundSize: i === 0 ? "574.67% 1551.52%" : "578.52% 1551.52%",
              backgroundPosition: `${x}% 32.933%`,
            }}
          >
            <h3 className="w-full text-center text-lg font-bold text-white uppercase drop-shadow-md">
              {title}
            </h3>
            <Popup title={title} label="➜ En savoir +" className="pill blue min-h-11 px-4 text-sm">
              <p>{description}</p>
              <a className="pill blue mt-5" href="#realisations">
                Voir nos réalisations
              </a>
            </Popup>
          </article>
        ))}
      </div>
    </section>
  );
}
