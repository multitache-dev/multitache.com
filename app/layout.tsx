import type { ReactNode } from "react";
import type { Metadata } from "next";
import "./styles.css";

export const metadata: Metadata = {
  title: "MULTITÂCHE - Artisan dans le bâtiment dans le Grésivaudan",
  description:
    "Plomberie, électricité, peinture et climatisation : une seule équipe pour toute votre rénovation dans le Grésivaudan (Villard-Bonnot, Brignoud, Froges, Crolles, Le Versoud).",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="fr"
      className="font-sans antialiased motion-safe:scroll-smooth"
      suppressHydrationWarning
    >
      <body
        className="bg-sage-light text-forest selection:bg-brand-yellow/30 min-h-screen overflow-x-hidden"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
