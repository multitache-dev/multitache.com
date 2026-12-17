import Image from "next/image";
const steps = [
  [
    "contact",
    "Prise de contact",
    "Expliquez-nous votre projet. On échange sur vos besoins et on organise une visite si nécessaire.",
    "On écoute vos besoins",
    { fill: "bg-sage", border: "border-sage", label: "bg-step-green text-step-green-ink" },
  ],
  [
    "devis",
    "Devis & planification",
    "Nous évaluons les travaux, vous remettons un devis clair sous 48 h et fixons ensemble le calendrier.",
    "Un devis sous 48 h",
    {
      fill: "bg-brand-blue",
      border: "border-brand-blue",
      label: "bg-step-blue text-step-blue-ink",
    },
  ],
  [
    "travaux",
    "Travaux & remise des clés",
    "Nous réalisons les travaux, puis faisons le point avec vous avant de vous rendre un chantier propre.",
    "Un chantier propre",
    {
      fill: "bg-brand-yellow",
      border: "border-brand-yellow",
      label: "bg-step-yellow text-step-yellow-ink",
    },
  ],
] as const;
export default function HowItWorks() {
  return (
    <section className="text-pine mx-auto w-[90%] max-w-[1113px] py-16 text-center lg:pt-[85px] lg:pb-[72px]">
      <span className="border-sage bg-sage-light rounded-full border px-4 py-1 text-sm font-semibold uppercase">
        Notre processus
      </span>
      <h2 className="mt-4 text-[clamp(2rem,3.13vw,47px)] font-bold">Comment ça marche ?</h2>
      <p className="text-leaf mx-auto mt-3 max-w-[510px] text-xl leading-relaxed">
        Du premier appel à la remise des clés : un parcours clair, avec un interlocuteur à chaque
        étape.
      </p>
      <ol className="mx-auto mt-[42px] grid max-w-[954px] justify-items-center gap-7 md:grid-cols-3 md:justify-between md:bg-[url('/accueil/liaison.svg')] md:bg-center md:bg-no-repeat lg:gap-[82px]">
        {steps.map(([icon, title, body, tag, color], i) => (
          <li
            key={icon}
            className="flex w-full max-w-[360px] flex-col items-center gap-4 md:odd:flex-col-reverse md:odd:justify-end"
          >
            <div className={`grid size-[54px] place-items-center rounded-full ${color.fill}`}>
              <Image src={`/accueil/${icon}.svg`} alt="" width={24} height={24} />
            </div>
            <div className="border-sage-border shadow-step grid justify-items-start gap-3 rounded-[19px] border-2 bg-white p-5 text-left">
              <span
                className={`rounded-full border px-2 py-1 text-xs font-semibold ${color.border} ${color.label}`}
              >
                ÉTAPE 0{i + 1}
              </span>
              <h3 className="text-[23px] leading-[1.15] font-bold">{title}</h3>
              <span className={`h-[3px] w-7 ${color.fill}`} />
              <p className="text-leaf">{body}</p>
              <span
                className={`rounded-full px-2 py-1 text-[11px] font-semibold uppercase ${color.label}`}
              >
                {tag}
              </span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
