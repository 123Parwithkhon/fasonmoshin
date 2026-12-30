"use client";
import { useRouter } from "next/navigation";
import type { Lang } from "@/lib/i18n";

export function LangSwitch({ lang }: { lang: Lang }) {
  const router = useRouter();
  const toggle = () => {
    document.cookie = `lang=${lang === "ru" ? "tg" : "ru"}; path=/; max-age=31536000`;
    router.refresh();
  };
  return <button onClick={toggle} className="font-bold">{lang === "ru" ? "ТҶ" : "РУ"}</button>;
}