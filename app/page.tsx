import "@fontsource-variable/outfit";
import "@fontsource-variable/lora";
import "@fontsource-variable/lora/wght-italic.css";
import Header from "components/ui/header";
import Hero from "components/homepage/hero";
import Renovations from "components/homepage/renovations";
import About from "components/homepage/aboutMap";
import Realisations from "components/homepage/realisations";
import HowItWorks from "components/homepage/howItWorks";
import ContactCta from "components/homepage/contactCta";
import Footer from "components/ui/footer";

export default function Homepage() {
  return (
    <div className="font-outfit text-forest bg-white leading-[1.3] [&_button]:cursor-pointer">
      <Header />
      <main>
        <Hero />
        <Renovations />
        <About />
        <HowItWorks />
        <Realisations />
        <ContactCta />
      </main>
      <Footer />
    </div>
  );
}
