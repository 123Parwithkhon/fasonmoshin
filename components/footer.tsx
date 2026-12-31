import Link from "next/link";
import { readContent } from "@/lib/content";
import { getLang } from "@/lib/lang";

export async function Footer() {
  const tg = (await getLang()) === "tg";
  const { settings } = await readContent();
  const links = [
    { href: "/#catalog", label: tg ? "Феҳрист" : "Каталог" },
    { href: "/#sets", label: tg ? "Маҷмӯаҳо" : "Подборки" },
    { href: "/car", label: tg ? "Мошини ман" : "Моя машина" },
    { href: "/track", label: tg ? "Пайгирии фармоиш" : "Отследить заказ" },
  ];
  return (
    <footer className="mt-10 border-t bg-card px-4 pt-8 pb-24">
      <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-3">
        <div>
          <p className="text-xl font-black">Fason<span className="text-primary">Moshin</span></p>
          <p className="text-muted-foreground">{tg ? "Лавозимот барои мошини шумо" : "Аксессуары для вашей машины"}</p>
        </div>
        <nav className="flex flex-col gap-2">
          {links.map((l) => <Link key={l.href} href={l.href} className="hover:text-primary">{l.label}</Link>)}
        </nav>
        <div className="flex flex-col gap-2">
          <a href={`tel:${settings.phone}`} className="text-xl font-bold text-primary">{settings.phone}</a>
          <a href={`https://wa.me/${settings.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener">WhatsApp</a>
          <a href={settings.instagram} target="_blank" rel="noopener">Instagram</a>
        </div>
      </div>
    </footer>
  );
}