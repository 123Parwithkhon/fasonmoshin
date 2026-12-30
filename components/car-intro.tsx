"use client";
import { useEdits } from "@/lib/edits";

export function CarIntro({ title }: { title: string }) {
  const e = useEdits("car").main;
  return (
    <>
      {e?.image && <img src={e.image} alt="" className="h-48 w-full rounded-xl object-cover" />}
      <h1 className="text-3xl font-black">{e?.title ?? title}</h1>
      {e?.text && <p>{e.text}</p>}
    </>
  );
}