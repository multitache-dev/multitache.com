import type { Metadata } from "next";
import Header from "@/components/ui/header";
import Footer from "@/components/ui/footer";
import GoogleReviewsBadge from "@/components/homepage/googleReviewsBadge";
import ServicesContent from "@/components/services/ServicesContent";

export const metadata: Metadata = {
  title: "Nos services et réalisations | MULTITÂCHE - Artisans dans le Grésivaudan",
  description:
    "Découvrez nos réalisations et les services que nous mettons à votre disposition pour concrétiser tous vos projets.",
};

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#334029]">
      <GoogleReviewsBadge />
      <Header />

      <main className="flex-1 bg-white px-4 py-10 sm:px-6 sm:py-12 md:py-16 lg:px-[70px]">
        <div className="mx-auto max-w-[1372px]">
          {/* En-tête */}
          <div className="mb-10 text-center md:mb-16">
            <h1 className="mb-4 text-3xl leading-[1.3] font-bold text-[#334029] sm:text-4xl md:text-[49px]">
              Nos services et réalisations
            </h1>
            <p className="mx-auto max-w-[1200px] text-base leading-[1.3] text-[#0f140d] sm:text-xl md:text-[26px]">
              Découvrez nos réalisations et les services que nous mettons à votre disposition pour
              concrétiser tous vos projets.
            </p>
          </div>

          {/* Catalogue : filtres à gauche + grille adaptative */}
          <ServicesContent />
        </div>
      </main>

      <Footer />
    </div>
  );
}
