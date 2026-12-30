import Link from "next/link";
import { AuthButtons } from "@/components/auth-buttons";
import { LangSwitch } from "@/components/lang-switch";
import { readContent } from "@/lib/content";
import { dict } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

export async function Header() {
  const lang = await getLang();
  const t = dict[lang];
  const { settings } = await readContent();
  const links = [
    { href: "/#catalog", label: t.catalog },
    { href: "/#sets", label: t.sets },
    { href: "/car", label: lang === "tg" ? "Мошини ман" : "Моя машина" },
  ];
  return (
    <header className="sticky top-0 z-10 border-b">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-xl font-black">
          <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground">
            <svg viewBox="0 0 32 24" aria-hidden className="w-7">
              <path d="M2 20l8-13 5 7 5-10 10 16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
            </svg>
          </span>
          <span>Fason<span className="text-primary">Moshin</span></span>
        </Link>
        <nav className="order-last flex w-full justify-center gap-1 rounded-full bg-card p-1 text-sm md:order-none md:w-auto">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-full px-4 py-2 transition-colors hover:bg-primary hover:text-primary-foreground">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 text-sm">
          <a href={`tel:${settings.phone}`} className="hidden font-bold text-primary lg:inline">{settings.phone}</a>
          <span className="rounded-full border px-3 py-2"><LangSwitch lang={lang} /></span>
          <AuthButtons lang={lang} />
        </div>
      </div>
    </header>
  );
}