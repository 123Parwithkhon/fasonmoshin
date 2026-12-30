import type { Lang } from "@/lib/i18n";

export async function getLang(): Promise<Lang> {
  return process.env.SITE_LANG === "tg" ? "tg" : "ru";
}