"use client";
import Link from "next/link";
import { useState } from "react";
import { readUser, saveUser, useUser } from "@/components/auth-buttons";
import { useCart } from "@/components/cart";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const words = {
  ru: { login: "Вход", signup: "Регистрация", name: "Имя", phone: "Телефон", city: "Город", enter: "Войти",
    create: "Зарегистрироваться", toLogin: "Уже есть профиль? Войти", toSignup: "Нет профиля? Регистрация",
    account: "Мой профиль", out: "Выйти", cart: "Перейти в корзину", missing: "Профиль с таким номером не найден.",
    demo: "Демо-режим: данные сохраняются только в этом браузере." },
  tg: { login: "Даромадан", signup: "Бақайдгирӣ", name: "Ном", phone: "Телефон", city: "Шаҳр", enter: "Даромадан",
    create: "Бақайд гирифтан", toLogin: "Профил доред? Дароед", toSignup: "Профил надоред? Бақайдгирӣ",
    account: "Профили ман", out: "Баромадан", cart: "Ба сабад", missing: "Профил бо ин рақам ёфт нашуд.",
    demo: "Реҷаи намоишӣ: маълумот танҳо дар ҳамин браузер мемонад." },
};

export function AccountForm({ signup }: { signup: boolean }) {
  const t = words[useCart().lang];
  const user = useUser();
  const [note, setNote] = useState("");

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const get = (k: string) => String(form.get(k) ?? "").trim();
    if (signup) return saveUser({ name: get("name"), phone: get("phone"), city: get("city"), active: true });
    const saved = readUser();
    if (saved && saved.phone === get("phone")) saveUser({ ...saved, active: true });
    else setNote(t.missing);
  }

  return (
    <main className="mx-auto max-w-md p-4 pt-10 pb-24">
      <div className="space-y-4 rounded-2xl border bg-card p-6">
        <h1 className="text-3xl font-black">{user?.active ? t.account : signup ? t.signup : t.login}</h1>
        {user?.active ? (
          <>
            <p className="text-xl font-bold">{user.name}</p>
            <p>{user.phone}<br />{user.city}</p>
            <Link href="/cart" className="block rounded-full bg-primary p-3 text-center font-bold text-primary-foreground">{t.cart}</Link>
            <Button variant="outline" className="w-full" onClick={() => saveUser({ ...user, active: false })}>{t.out}</Button>
          </>
        ) : (
          <>
            <form onSubmit={submit} className="space-y-3">
              {signup && <Input name="name" placeholder={t.name} aria-label={t.name} minLength={2} required />}
              <Input name="phone" type="tel" placeholder={t.phone} aria-label={t.phone} minLength={9} required />
              {signup && <Input name="city" placeholder={t.city} aria-label={t.city} required />}
              <Button type="submit" className="w-full">{signup ? t.create : t.enter}</Button>
            </form>
            <p role="status">{note}</p>
            <Link href={signup ? "/login" : "/register"} className="block text-center text-primary">{signup ? t.toLogin : t.toSignup}</Link>
          </>
        )}
        <p className="text-sm text-muted-foreground">{t.demo}</p>
      </div>
    </main>
  );
}