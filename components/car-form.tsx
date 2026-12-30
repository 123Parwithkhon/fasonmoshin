"use client";
import { useActionState } from "react";
import { sendCar, type CarState } from "@/app/car/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Lang } from "@/lib/i18n";

const labels = {
  ru: { brand: "Марка", model: "Модель", year: "Год", name: "Имя", phone: "Телефон", send: "Отправить заявку" },
  tg: { brand: "Тамға", model: "Модел", year: "Сол", name: "Ном", phone: "Телефон", send: "Фиристодан" },
};
const start: CarState = { message: "", values: {} };

export function CarForm({ lang }: { lang: Lang }) {
  const [state, action, pending] = useActionState(sendCar, start);
  const t = labels[lang];
  return (
    <form action={action} className="space-y-3">
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" />
      {(["brand", "model", "year", "name", "phone"] as const).map((k) => (
        <label key={k} className="block">{t[k]}
          <Input name={k} required defaultValue={state.values[k]}
            type={k === "year" ? "number" : k === "phone" ? "tel" : "text"} />
        </label>
      ))}
      <Button type="submit" disabled={pending} className="w-full">{t.send}</Button>
      <p role="status">{state.message}</p>
    </form>
  );
}