import { CarForm } from "@/components/car-form";
import { getLang } from "@/lib/lang";

export default async function CarPage() {
  const lang = await getLang();
  return (
    <main className="mx-auto max-w-lg space-y-4 p-4 pb-24">
      <h1 className="text-3xl font-black">{lang === "tg" ? "Интихоб барои мошин" : "Подбор под машину"}</h1>
      <CarForm lang={lang} />
    </main>
  );
}