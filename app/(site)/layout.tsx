import "@fontsource-variable/outfit";
import "@fontsource-variable/lora";
import "@fontsource-variable/lora/wght-italic.css";
import Header from "components/ui/header";
import Footer from "components/ui/footer";

export const dynamic = "error";
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-outfit text-forest [&_:focus-visible]:outline-step-blue-ink bg-white leading-[1.3] [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-4 [&_button]:cursor-pointer [&_section]:scroll-mt-16 lg:[&_section]:scroll-mt-20">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-white focus:p-4"
        href="#contenu"
      >
        Aller au contenu
      </a>
      <Header />
      <main id="contenu">{children}</main>
      <Footer />
    </div>
  );
}
