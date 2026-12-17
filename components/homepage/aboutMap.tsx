import Image from "next/image";
import { Contact } from "./actions";
export default function About() {
  return (
    <section
      id="about"
      className="bg-[url('/accueil/points.svg')] bg-center bg-no-repeat py-16 lg:pb-[78px]"
    >
      <div className="mx-auto grid w-[90%] max-w-[1113px] items-center gap-10 lg:grid-cols-[43%_49%] lg:justify-between">
        <div className="text-pine grid justify-items-start gap-[22px]">
          <p className="font-bold">Artisan local, rénovation durable</p>
          <h2 className="font-lora text-[clamp(2rem,3.24vw,49px)] leading-[1.15]">
            Rénovez votre bien,
            <br />
            <em>selon vos envies !</em>
          </h2>
          <div className="text-leaf grid gap-2.5 text-[19px] leading-[26px]">
            <p>
              Depuis 2003, Multitâche accompagne les particuliers du Grésivaudan dans leurs travaux
              de rénovation. Basés à Villard-Bonnot, nous intervenons à Brignoud, Froges, Crolles et
              Le Versoud.
            </p>
            <p>
              Un seul interlocuteur du premier coup de fil à la remise des clés, un devis clair sous
              48 h et des chantiers laissés propres.
            </p>
          </div>
          <Contact
            quote
            label="Demander un devis"
            className="hover:bg-sage rounded-lg border-2 px-5 py-3 font-semibold"
          />
        </div>
        <div className="mx-auto grid w-full max-w-[548px] grid-cols-2 gap-[4%]">
          <div className="grid gap-[3%] pt-[25%]">
            <Image
              src="/accueil/installation.png"
              width={263}
              height={337}
              className="shadow-photo aspect-[263/337] w-full rounded-[14%] border-2 border-white object-cover"
              alt="Intervention sur une installation"
            />
            <Image
              src="/accueil/peinture.png"
              width={263}
              height={189}
              className="shadow-photo aspect-[263/189] w-full rounded-full border-2 border-white object-cover"
              alt="Travaux de peinture"
            />
          </div>
          <div className="flex flex-col gap-[3%]">
            <Image
              src="/accueil/electricite.png"
              width={263}
              height={245}
              className="shadow-photo aspect-[263/245] w-full rounded-t-full border-2 border-white object-cover"
              alt="Intervention électrique"
            />
            <Image
              src="/accueil/plomberie.png"
              width={263}
              height={282}
              className="shadow-photo aspect-[263/282] w-full rounded-[13%] border-2 border-white object-cover"
              alt="Intervention sous un lavabo"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
