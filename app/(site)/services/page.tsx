import { PendingPage } from "@/components/ui/siteSection";
const title = "Services & réalisations";
export const metadata = { title: title + " | Multitâche" };
export default function Page() {
  return <PendingPage title={title} catalogue />;
}
