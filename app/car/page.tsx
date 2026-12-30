import { CarForm } from "@/components/car-form";
import { CarIntro } from "@/components/car-intro";
import { getLang } from "@/lib/lang";

export default async function CarPage() {
  const lang = await getLang();
  return (
    <main className="mx-auto max-w-lg space-y-4 p-4 pb-24">
      <CarIntro title={lang === "tg" ? "Интихоб барои мошин" : "Подбор под машину"} />
      <CarForm lang={lang} />
    </main>
  );
}