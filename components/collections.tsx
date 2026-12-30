import { SetsView } from "@/components/sets-view";
import { readContent } from "@/lib/content";
import { getLang } from "@/lib/lang";
import { text } from "@/lib/text";

export async function Collections() {
  const { sets } = await readContent();
  const lang = await getLang();
  return (
    <section id="sets" className="mt-16 scroll-mt-16">
      <h2 className="mb-4 text-2xl font-black">{text[lang].sets}</h2>
      <SetsView sets={sets} />
    </section>
  );
}