import Link from "next/link";
import { buttonVariants } from "../ui/button";
export default function ContactCta() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-[774px] px-6 py-16 text-center lg:pt-[95px] lg:pb-[98px]"
    >
      <div className="bg-sage shadow-contact rounded-[28px] px-6 py-10">
        <h2 className="text-[31px] font-bold">Nous contacter</h2>
        <p className="text-pine mx-auto mt-2 mb-6 max-w-[480px] text-[17.5px]">
          Une question, un projet ou une urgence ? Écrivez-nous pour échanger sur vos travaux.
        </p>
        <Link
          href="/contact"
          className={buttonVariants({
            variant: "ocean",
            size: "touch",
            className: "min-h-[58px] max-w-full px-7",
          })}
        >
          Accéder à la page de contact
        </Link>
      </div>
    </section>
  );
}
