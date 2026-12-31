"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Lang } from "@/lib/i18n";

const labels = {
  ru: { brand: "Марка", model: "Модель", year: "Год", send: "Отправить SMS" },
  tg: { brand: "Тамға", model: "Модел", year: "Сол", send: "Фиристодани SMS" },
};

export function CarForm({ lang }: { lang: Lang }) {
  const [car, setCar] = useState({ brand: "", model: "", year: "" });
  const t = labels[lang];
  return (
    <form className="space-y-3" onSubmit={(e) => {
      e.preventDefault(); localStorage.setItem("my_car", [car.brand, car.model, car.year].join(" "));
      window.location.href = `sms:+992871112323?body=${encodeURIComponent(`${car.brand} ${car.model}, ${car.year}`)}`;
    }}>
      {(["brand", "model", "year"] as const).map((k) => (
        <label key={k} className="block">{t[k]}
          <Input required type={k === "year" ? "number" : "text"} value={car[k]} onChange={(e) => setCar({ ...car, [k]: e.target.value })} />
        </label>
      ))}
      <Button type="submit" className="w-full">{t.send}</Button>
    </form>
  );
}
