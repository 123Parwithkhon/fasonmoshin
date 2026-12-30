import Image from "next/image";
import Link from "next/link";
import { readContent } from "@/lib/content";
import { dict, nameOf } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { getProducts } from "@/lib/store";
import { text } from "@/lib/text";

export async function Collections() {
  const products = await getProducts();
  const { sets } = await readContent();
  const lang = await getLang();
  return (
    <section id="sets" className="mt-16 scroll-mt-16">
      <h2 className="mb-4 text-2xl font-black">{text[lang].sets}</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {sets.map((s) => (
          <div key={s.id} className="rounded-lg bg-card p-4">
            {s.image && <Image src={s.image} alt="" width={600} height={400} className="mb-3 h-40 w-full rounded-lg object-cover" />}
            <h3 className="mb-2 border-b-2 border-primary pb-2 font-bold">{lang === "tg" && s.title_tg ? s.title_tg : s.title}</h3>
            {products.filter((p) => s.slugs.includes(p.slug)).map((p) => (
              <Link key={p.id} href={`/product/${p.slug}`} className="flex justify-between gap-3 py-2">
                <span>{nameOf(lang, p)}</span>
                <b className="whitespace-nowrap text-primary">{p.price} {dict[lang].cur}</b>
              </Link>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}