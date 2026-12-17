import Hero from "@/components/homepage/hero";
import About from "@/components/homepage/aboutMap";
import HowItWorks from "@/components/homepage/howItWorks";
import ContactCta from "@/components/homepage/contactCta";
import Renovations from "@/components/homepage/renovations";
import Realisations from "@/components/homepage/realisations";

export default function Homepage() {
  return (
    <>
      <Hero />
      <Renovations />
      <About />
      <HowItWorks />
      <Realisations />
      <ContactCta />
    </>
  );
}
