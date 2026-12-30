"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Lang } from "@/lib/i18n";

export type User = { name: string; phone: string; city: string; active: boolean };

export function readUser(): User | null {
  try { return JSON.parse(localStorage.getItem("user") ?? "null") as User | null; } catch { return null; }
}
export function saveUser(user: User) {
  localStorage.setItem("user", JSON.stringify(user));
  window.dispatchEvent(new Event("user"));
}

export function useUser() {
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    const load = () => setUser(readUser());
    load();
    window.addEventListener("user", load);
    return () => window.removeEventListener("user", load);
  }, []);
  return user;
}

export function AuthButtons({ lang }: { lang: Lang }) {
  const user = useUser();
  const tg = lang === "tg";
  const yellow = "rounded-full bg-primary px-4 py-2 font-bold text-primary-foreground";
  if (user?.active) return <Link href="/profile" className={yellow}>👤 {user.name}</Link>;
  return (
    <>
      <Link href="/login" className="rounded-full border px-4 py-2">{tg ? "Даромадан" : "Войти"}</Link>
      <Link href="/register" className={`hidden sm:block ${yellow}`}>{tg ? "Бақайдгирӣ" : "Регистрация"}</Link>
    </>
  );
}
