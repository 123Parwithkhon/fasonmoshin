"use client";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart";

export function MyCar() {
  const { lang } = useCart();
  const [car, setCar] = useState("");
  useEffect(() => setCar(localStorage.getItem("my_car") ?? ""), []);
  if (!car) return null;
  const tg = lang === "tg";
  return (
    <div className="mb-3 flex items-center justify-between gap-3 rounded-2xl border border-primary p-3">
      <p>{tg ? "Салом! Мошини шумо:" : "Привет! Ваша машина:"} <b className="text-primary">{car}</b><br />
        <span className="text-sm text-muted-foreground">{tg ? "Мувофиқати молро бо занг аниқ кунед." : "Совместимость товара уточните по телефону."}</span></p>
      <button className="shrink-0 underline" onClick={() => { localStorage.removeItem("my_car"); setCar(""); }}>{tg ? "Нест кардан" : "Забыть"}</button>
    </div>
  );
}