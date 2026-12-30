"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useEdits } from "@/lib/edits";

type Slide = { href: string; title: string; price: string; image: string | null };

export function Slider({ slides: source }: { slides: Slide[] }) {
  const edits = useEdits("slides");
  const slides = source.map((s, i) => {
    const e = edits[i];
    return e ? { ...s, title: e.title ?? s.title, price: e.text ?? s.price, image: e.image ?? s.image } : s;
  });
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = (i: number) => {
    const el = track.current;
    if (el) el.scrollTo({ left: el.clientWidth * ((i + slides.length) % slides.length), behavior: "smooth" });
  };

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => go(index + 1), 5000);
    return () => clearTimeout(timer);
  });

  const arrow = "absolute top-1/2 -translate-y-1/2 rounded-full bg-background/80 px-4 py-2 text-2xl";

  return (
    <div className="relative mt-10" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div ref={track} className="flex snap-x snap-mandatory overflow-x-auto rounded-xl [scrollbar-width:none]"
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {slides.map((s) => (
          <Link key={s.href} href={s.href} className="relative h-64 w-full shrink-0 snap-start bg-card md:h-96">
            {s.image && <Image src={s.image} alt="" fill sizes="(max-width: 1152px) 100vw, 1152px" className="object-cover" />}
            <span className="absolute inset-x-0 bottom-0 bg-background/85 p-4">
              <span className="block text-xl font-bold">{s.title}</span>
              <span className="text-2xl font-black text-primary">{s.price}</span>
            </span>
          </Link>
        ))}
      </div>
      <button type="button" aria-label="←" className={`${arrow} left-2`} onClick={() => go(index - 1)}>‹</button>
      <button type="button" aria-label="→" className={`${arrow} right-2`} onClick={() => go(index + 1)}>›</button>
      <div className="mt-3 flex justify-center gap-2">
        {slides.map((s, i) => (
          <button key={s.href} type="button" aria-label={s.title} onClick={() => go(i)}
            className={`h-2 rounded-full ${i === index ? "w-8 bg-primary" : "w-2 bg-muted-foreground"}`} />
        ))}
      </div>
    </div>
  );
}