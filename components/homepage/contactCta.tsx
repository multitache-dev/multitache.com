import { pill } from "components/ui/pill";
import { Contact } from "./actions";
export default function ContactCta() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-[774px] px-6 py-16 text-center lg:pt-[95px] lg:pb-[98px]"
    >
      <div className="bg-sage shadow-contact rounded-[28px] px-6 py-10">
        <h2 className="text-[31px] font-bold">Nous contacter</h2>
        <p className="text-olive mx-auto mt-2 mb-6 max-w-[480px] text-[17.5px]">
          Une question, un projet ou une urgence ? Écrivez-nous pour échanger sur vos travaux.
        </p>
        <Contact label="Accéder au formulaire de contact" className={pill({ size: "contact" })} />
      </div>
    </section>
  );
}
