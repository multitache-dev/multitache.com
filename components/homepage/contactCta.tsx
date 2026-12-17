import { Contact } from "./actions";
export default function ContactCta() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-[774px] px-6 py-16 text-center lg:pt-[95px] lg:pb-[98px]"
    >
      <div className="rounded-[28px] bg-[#bbcda8] px-6 py-10 shadow-lg">
        <h2 className="text-[31px] font-bold">Nous contacter</h2>
        <p className="mx-auto mt-2 mb-6 max-w-[480px]">
          Une question, un projet ou une urgence ? Écrivez-nous pour échanger sur vos travaux.
        </p>
        <Contact label="Accéder au formulaire de contact" className="pill blue min-h-14 px-6" />
      </div>
    </section>
  );
}
