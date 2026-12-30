"use client";
import { usePathname } from "next/navigation";
import type { Lang } from "@/lib/i18n";

export function LangSwitch({ lang }: { lang: Lang }) {
  const path = usePathname();
  const root = process.env.NEXT_PUBLIC_ROOT ?? "";
  return <a href={`${root}${lang === "ru" ? "/tg" : ""}${path}`} className="font-bold">{lang === "ru" ? "ТҶ" : "РУ"}</a>;
}