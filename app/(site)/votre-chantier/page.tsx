import { PendingPage } from "@/components/ui/siteSection";
const title = "Votre chantier";
export const metadata = { title: title + " | Multitâche" };
export default function Page() {
  return <PendingPage title={title} />;
}
