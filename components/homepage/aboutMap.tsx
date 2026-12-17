import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "../ui/button";
export default function About() {
  return (
    <section
      id="about"
      className="bg-[url('/accueil/points.svg')] bg-center bg-no-repeat py-10 lg:py-16 lg:pb-[78px]"
    >
      <div className="mx-auto grid w-[90%] max-w-[1113px] items-center gap-10 lg:grid-cols-[43%_49%] lg:justify-between">
        <div className="text-pine grid justify-items-start gap-[22px]">
          <p className="font-bold">Artisan local, rénovation durable</p>
          <h2 className="font-lora text-[clamp(2rem,3.24vw,49px)] leading-[1.15]">
            Rénovez votre bien,
            <br />
            <em>selon vos envies !</em>
          </h2>
          <div className="text-leaf grid gap-2.5 text-base leading-[26px] md:text-[19px]">
            <p>
              Depuis 2003, Multitâche accompagne les particuliers du Grésivaudan dans leurs travaux
              de rénovation. Basés à Villard-Bonnot, nous intervenons à Brignoud, Froges, Crolles et
              Le Versoud.
            </p>
            <p>
              Vous gardez le même interlocuteur du premier appel à la remise des clés. Nous vous
              remettons un devis sous 48 h.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              href="/contact"
              className={buttonVariants({
                variant: "outline",
                size: "touch",
                className: "border-2 border-pine bg-transparent hover:bg-sage",
              })}
            >
              Demander un devis
            </Link>
            <Link
              className="inline-flex min-h-11 items-center underline underline-offset-4"
              href="/qui-sommes-nous"
            >
              Qui sommes-nous ?
            </Link>
          </div>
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
