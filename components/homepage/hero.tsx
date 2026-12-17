import Link from "next/link";
import { buttonVariants } from "../ui/button";
import Logo from "../ui/logo";

export default function Hero() {
  return (
    <section className="bg-sage relative isolate overflow-clip px-5 pt-[70px] pb-[100px] text-center [clip-path:polygon(0_0,100%_0,100%_94%,0_100%)] md:pt-[135px] md:pb-[125px] md:[clip-path:polygon(0_0,100%_0,100%_88%,0_100%)]">
      <div className="after:bg-cream/82 absolute inset-0 -z-10 bg-[url('/accueil/photos.png')] bg-size-[590.41%_1600%] bg-position-[38.69%_32.917%] bg-no-repeat after:absolute after:inset-0 max-md:left-1/2 max-md:w-[1400px] max-md:-translate-x-1/2" />
      <Logo large />
      <h1 className="mt-8 text-[clamp(2rem,4.18vw,63px)] leading-[1.3] font-bold">
        MULTITÂCHE, artisan dans le
        <br className="hidden md:block" /> bâtiment
        <span className="sr-only"> dans le Grésivaudan</span>
      </h1>
      <p className="text-olive mx-auto mt-3 max-w-[600px] md:text-[19px]">
        Plomberie, électricité, peinture et climatisation&nbsp;: une seule équipe pour toute votre
        rénovation.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3 md:mt-[85px]">
        <Link
          href="/contact"
          className={buttonVariants({
            variant: "sunshine",
            size: "touch",
            className: "w-full max-w-[260px] md:min-h-[60px] md:w-[247px]",
          })}
        >
          Demander un devis gratuit
        </Link>
        <Link
          href="/contact"
          className={buttonVariants({
            variant: "ocean",
            size: "touch",
            className: "w-full max-w-[260px] md:min-h-[60px] md:w-[165px]",
          })}
        >
          Nous contacter
        </Link>
        <Link
          href="/avis"
          className={buttonVariants({
            variant: "ghost",
            size: "touch",
            className:
              "w-full max-w-[260px] rounded-full bg-white text-brand-blue md:min-h-[60px] md:w-[161px]",
          })}
        >
          Laisser un avis
        </Link>
      </div>
    </section>
  );
}
