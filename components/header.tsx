import Link from "next/link";
import { LangSwitch } from "@/components/lang-switch";
import { readContent } from "@/lib/content";
import { dict } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

export async function Header() {
  const lang = await getLang();
  const t = dict[lang];
  const { settings } = await readContent();
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b bg-background px-4 py-3">
      <Link href="/" className="text-lg font-black">Fason<span className="text-primary">Moshin</span></Link>
      <nav className="flex items-center gap-3 text-sm">
        <Link href="/#catalog" className="hidden sm:inline">{t.catalog}</Link>
        <Link href="/#sets" className="hidden sm:inline">{t.sets}</Link>
        <Link href="/car">{lang === "tg" ? "Мошини ман" : "Моя машина"}</Link>
        <a href={`tel:${settings.phone}`} className="text-primary">{t.call}</a>
        <LangSwitch lang={lang} />
      </nav>
    </header>
  );
}