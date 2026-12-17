import { getServices } from "@/app/catalogue";
import { ServiceGrid } from "@/components/catalogue/services";

export default async function Renovations() {
  const services = await getServices();
  return (
    <section className="mx-auto w-[90%] max-w-[1113px] py-10 lg:pt-[75px] lg:pb-[92px]">
      <h2 className="text-[clamp(2rem,3.13vw,47px)] font-bold">Nos rénovations</h2>
      <p className="text-olive mt-2 max-w-[590px] md:text-lg">
        De la salle de bains au chauffage, découvrez nos savoir-faire pour rénover votre logement
        dans le Grésivaudan.
      </p>
      <ServiceGrid services={services.slice(0, 4)} />
    </section>
  );
}
