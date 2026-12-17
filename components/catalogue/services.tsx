import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/app/catalogue";
import { buttonVariants } from "../ui/button";
import { Card } from "../ui/card";

// Les quatre cadrages proviennent de la planche photo fournie dans Figma.
const crops = {
  bath: "bg-size-[574.67%_1551.52%] bg-position-[16.01%_32.933%]",
  zap: "bg-size-[578.52%_1551.52%] bg-position-[38.71%_32.933%]",
  paint: "bg-size-[578.52%_1551.52%] bg-position-[61.43%_32.933%]",
  wind: "bg-size-[578.52%_1551.52%] bg-position-[84.01%_32.933%]",
  tools: "bg-size-[574.67%_1551.52%] bg-position-[16.01%_32.933%]",
};

export function ServiceCard({ service, href }: { service: Service; href: string }) {
  const { title, icon } = service.entry;
  return (
    <Card className="rounded-[22px] py-0 ring-0 md:rounded-[28px]">
      <Link
        href={href}
        className={`before:from-pine/65 hover:before:from-pine/90 relative isolate flex aspect-[3/4] min-h-48 flex-col items-start justify-between gap-3 bg-[url('/accueil/photos.png')] bg-no-repeat p-2 before:absolute before:inset-0 before:-z-10 before:bg-linear-to-b before:via-black/0 before:to-black/20 focus-visible:outline-offset-[-5px]! sm:p-4 ${crops[icon]}`}
      >
        <h3 className="w-full pt-2 text-center text-sm font-bold text-balance text-white uppercase drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)] sm:text-lg">
          {title}
        </h3>
        <span
          className={buttonVariants({
            variant: "ocean",
            size: "touch",
            className: "min-h-11 max-w-full gap-1 px-2 text-xs sm:gap-2 sm:px-4 sm:text-sm",
          })}
        >
          <ArrowRight /> En savoir +
        </span>
      </Link>
    </Card>
  );
}
export function ServiceGrid({ services }: { services: Service[] }) {
  return (
    <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      {services.map((service) => (
        <ServiceCard key={service.slug} service={service} href="/services" />
      ))}
    </div>
  );
}
