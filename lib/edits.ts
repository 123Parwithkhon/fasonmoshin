"use client";
import { useEffect, useState } from "react";

export type Edit = { title?: string; text?: string; price?: number; image?: string; in_stock?: boolean };
export type Edits = Record<string, Edit>;

export function useEdits(section: string) {
  const [edits, setEdits] = useState<Edits>({});
  useEffect(() => {
    const load = () => {
      try { setEdits(JSON.parse(localStorage.getItem(`edit_${section}`) ?? "{}") as Edits); } catch {}
    };
    load();
    window.addEventListener("edits", load);
    return () => window.removeEventListener("edits", load);
  }, [section]);
  return edits;
}

export function saveEdit(section: string, id: string, edit: Edit | null) {
  const all = JSON.parse(localStorage.getItem(`edit_${section}`) ?? "{}") as Edits;
  if (edit) all[id] = { ...all[id], ...edit };
  else delete all[id];
  localStorage.setItem(`edit_${section}`, JSON.stringify(all));
  window.dispatchEvent(new Event("edits"));
}

export async function shrink(file: File) {
  const img = await createImageBitmap(file);
  const scale = Math.min(1, 800 / img.width);
  const canvas = document.createElement("canvas");
  canvas.width = img.width * scale;
  canvas.height = img.height * scale;
  canvas.getContext("2d")?.drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.7);
}
