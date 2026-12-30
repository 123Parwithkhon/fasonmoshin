import { ManagerPanel } from "@/components/manager-panel";
import { readContent } from "@/lib/content";

export default async function ManagerPage() {
  const { sets, slides } = await readContent();
  return <ManagerPanel sets={sets} slides={slides.filter((s) => s.visible)} />;
}