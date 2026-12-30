import { Catalog } from "@/components/catalog";
import { Collections } from "@/components/collections";
import { Info } from "@/components/info";
import { Slider } from "@/components/slider";
import { readContent } from "@/lib/content";
import { dict, nameOf } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { getProducts } from "@/lib/store";

export default async function Home() {
  const products = await getProducts();
  const { categories, slides, settings } = await readContent();
  const lang = await getLang();
  const t = dict[lang];
  const tg = lang === "tg";
  const own = slides.filter((s) => s.visible).map((s) => ({
    href: s.slug ? `/product/${s.slug}?s=${s.id}` : `/?s=${s.id}#catalog`,
    title: (tg && s.title_tg) || s.title, price: (tg && s.text_tg) || s.text, image: s.image,
  }));
  const banner = own.length ? own : products.slice(0, 4).map((p) => ({
    href: `/product/${p.slug}`, title: nameOf(lang, p), price: `${p.price} ${t.cur}`, image: p.image_url,
  }));

  return (
    <main className="mx-auto max-w-6xl px-4 pb-24">
      <section className="py-14">
        <h1 className="max-w-3xl text-4xl font-black md:text-6xl">{(tg && settings.title_tg) || settings.title}</h1>
        <a href="#catalog" className="mt-6 inline-block rounded-md bg-primary px-5 py-3 font-bold text-primary-foreground">{t.choose}</a>
        {banner.length > 0 && <Slider slides={banner} />}
      </section>

      <Catalog categories={categories} />

      <Collections />
      <Info />
    </main>
  );
}