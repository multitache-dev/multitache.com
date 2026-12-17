import { pill } from "components/ui/pill";
import { Popup } from "./actions";

const trades = [
  [
    "Plomberie & salle de bains",
    "Installation de sanitaires, rénovation de douches et reprise des réseaux d’eau.",
    "bg-size-[574.67%_1551.52%] bg-position-[16.01%_32.933%]",
  ],
  [
    "Électricité & mise aux normes",
    "Rénovation du tableau, des prises et des circuits électriques.",
    "bg-size-[578.52%_1551.52%] bg-position-[38.71%_32.933%]",
  ],
  [
    "Peinture & finitions",
    "Préparation des supports, peinture des murs, des plafonds et des boiseries.",
    "bg-size-[578.52%_1551.52%] bg-position-[61.43%_32.933%]",
  ],
  [
    "Climatisation & pompe à chaleur",
    "Pose et mise en service de climatiseurs réversibles et de pompes à chaleur.",
    "bg-size-[578.52%_1551.52%] bg-position-[84.01%_32.933%]",
  ],
] as const;

export default function Renovations() {
  return (
    <section
      id="renovations"
      className="mx-auto w-[90%] max-w-[1113px] py-16 lg:pt-[75px] lg:pb-[92px]"
    >
      <h2 className="text-[clamp(2rem,3.13vw,47px)] font-bold">Nos rénovations</h2>
      <p className="text-olive mt-2 max-w-[590px] md:text-lg">
        Quatre grandes familles de travaux. Choisissez la vôtre pour découvrir les prestations et
        les chantiers déjà réalisés.
      </p>
      <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {trades.map(([title, description, crop]) => (
          <article
            key={title}
            className={`mx-auto flex aspect-[3/4] w-full max-w-[340px] flex-col items-start justify-between rounded-[28px] bg-black/20 bg-[url('/accueil/photos.png')] bg-no-repeat px-4 pt-5 pb-3 bg-blend-multiply ${crop}`}
          >
            <h3 className="w-full text-center text-lg font-bold text-white uppercase drop-shadow-md">
              {title}
            </h3>
            <Popup title={title} label="➜ En savoir +" className={pill({ size: "compact" })}>
              <p>{description}</p>
              <a className={pill({ className: "mt-5" })} href="#realisations">
                Voir nos réalisations
              </a>
            </Popup>
          </article>
        ))}
      </div>
    </section>
  );
}
