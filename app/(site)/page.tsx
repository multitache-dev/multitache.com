import Hero from "components/homepage/hero";
import Renovations from "components/homepage/renovations";
import AboutMap from "components/homepage/aboutMap";
import Realisations from "components/homepage/realisations";
import HowItWorks from "components/homepage/howItWorks";
import ContactCta from "components/homepage/contactCta";
import GoogleReviewsBadge from "components/homepage/googleReviewsBadge";
export default function Homepage() {
  return (
    <div className="flex min-h-screen flex-col text-[#1f3021]">
      <GoogleReviewsBadge />
      <div className="w-full bg-gradient-to-b from-[#bbcda8] via-[#dde8d5] via-50% to-white">
        <Hero />
        <Renovations />
      </div>
      <AboutMap />
      <HowItWorks />
      <div className="w-full bg-gradient-to-b from-white via-[#bbcda8]/40 via-45% to-white">
        <Realisations />
        <ContactCta />
      </div>
    </div>
  );
}
