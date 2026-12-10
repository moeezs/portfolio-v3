"use client";

import { useEffect, useRef, useState } from "react";
import type { Film } from "@/lib/live";

/* last letterboxd log as a tiny poster; click opens a card with the big poster */
export default function FilmThumb({ film }: { film: Film }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // close on outside click or escape
  useEffect(() => {
    if (!open) return;
    const onClick = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!film.poster) return null;

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={`last watched: ${film.title} ${film.rating}`}
        className="group block cursor-pointer"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={film.poster}
          alt=""
          className={`h-8 w-[22px] rounded-[3px] object-cover transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-0 group-hover:scale-110 ${open ? "scale-110" : "rotate-3"}`}
        />
      </button>

      <a
        href={film.href}
        target="_blank"
        rel="noopener noreferrer"
        className={`group absolute -right-2 top-full z-10 mt-2 w-32 rounded-md bg-background/90 p-2 text-right backdrop-blur-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "visible opacity-100" : "invisible opacity-0 -translate-y-1 blur-[2px]"}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={film.poster} alt="" className="ml-auto w-28 rounded-sm shadow-lg shadow-black/50" />
        <span className="mt-2 block text-xs text-foreground leading-tight group-hover:text-accent transition-colors">
          {film.title}
        </span>
        <span className="mt-0.5 block text-xs text-subtle">
          {film.rating} · {film.watched}
        </span>
      </a>
    </div>
  );
}
