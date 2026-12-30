import Image from "next/image";
import { readContent } from "@/lib/content";
import { getLang } from "@/lib/lang";
import { text } from "@/lib/text";

export async function Info() {
  const lang = await getLang();
  const t = text[lang];
  const { news, reviews, settings } = await readContent();
  const pick = (ru: string, tg: string) => (lang === "tg" && tg ? tg : ru);
  const posts = news.filter((n) => n.visible).reverse();

  return (
    <div className="mt-16 space-y-10">
      {posts.length > 0 && (
        <section>
          <h2 className="mb-4 text-2xl font-black">{lang === "tg" ? "Навигариҳо" : "Новости"}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {posts.map((n) => (
              <article key={n.id} className="overflow-hidden rounded-xl bg-card">
                {n.image && <Image src={n.image} alt="" width={600} height={400} className="h-48 w-full object-cover" />}
                <div className="p-4">
                  <h3 className="font-bold">{pick(n.title, n.title_tg)}</h3>
                  <p className="text-muted-foreground">{pick(n.text, n.text_tg)}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
      <section>
        <h2 className="mb-4 text-2xl font-black">{t.reviews}</h2>
        {reviews.filter((r) => r.visible).map((r) => (
          <figure key={r.id} className="mb-4 border-l-2 border-primary pl-4">
            <blockquote>«{pick(r.text, r.text_tg)}»</blockquote>
            <figcaption className="text-muted-foreground">{r.title}</figcaption>
          </figure>
        ))}
      </section>
      <section>
        <h2 className="mb-4 text-2xl font-black">{t.delivery}</h2>
        <p>{pick(settings.delivery, settings.delivery_tg)}</p>
      </section>
      <section>
        <h2 className="mb-4 text-2xl font-black">{t.contacts}</h2>
        <p><a href={`tel:${settings.phone}`} className="text-primary">{settings.phone}</a></p>
        <p><a href={settings.instagram} className="text-primary">Instagram</a></p>
      </section>
    </div>
  );
}