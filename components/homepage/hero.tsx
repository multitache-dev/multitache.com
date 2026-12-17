import Logo from "../ui/logo";
import { Contact, Reviews } from "./actions";

export default function Hero() {
  return (
    <section className="hero relative isolate px-5 text-center">
      <div
        className="photo absolute inset-0 -z-10"
        style={{ backgroundSize: "590.41% 1600%", backgroundPosition: "38.69% 32.917%" }}
      />
      <Logo large />
      <h1 className="mt-8 text-[clamp(2rem,4.18vw,63px)] leading-[1.3] font-bold">
        MULTITÂCHE, artisan dans le
        <br className="hidden md:block" /> bâtiment
        <span className="sr-only"> dans le Grésivaudan</span>
      </h1>
      <p className="mx-auto mt-3 max-w-[600px] text-[#616b54] md:text-[19px]">
        Plomberie, électricité, peinture et climatisation&nbsp;: une seule équipe pour toute votre
        rénovation.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3 md:mt-[85px]">
        <Contact quote label="Demander un devis gratuit" className="pill yellow w-[247px]" />
        <a href="#contact" className="pill blue w-[165px]">
          Nous contacter
        </a>
        <Reviews label="Laisser un avis" className="pill w-[161px] bg-white text-[#3e71b7]" />
      </div>
    </section>
  );
}
