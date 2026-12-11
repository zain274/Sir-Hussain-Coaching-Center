"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight, Facebook, ZoomIn } from "lucide-react";
import { SITE } from "@/lib/site";

const posters = [
  { src: "/images/gallery/poster-1.jpg", alt: "Free demo online class for Aga Khan Board" },
  { src: "/images/gallery/poster-3.jpg", alt: "Online classes: Mathematics, Physics, Chemistry, Biology" },
  { src: "/images/gallery/poster-4.jpg", alt: "O/A Level and Aga Khan Board online classes" },
  { src: "/images/gallery/poster-2.jpg", alt: "O/A Level online coaching, free demo class" },
  { src: "/images/gallery/poster-5.jpg", alt: "O/A Level online coaching classes" },
  { src: "/images/gallery/poster-6.jpg", alt: "O/A Levels online, why choose us" },
];

export default function Gallery() {
  const [idx, setIdx] = useState<number | null>(null);
  const close = () => setIdx(null);
  const step = (d: number) => setIdx((i) => (i === null ? i : (i + d + posters.length) % posters.length));

  useEffect(() => {
    if (idx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [idx]);

  return (
    <section id="gallery" className="bg-white py-12 sm:py-16">
      <div className="container-x">
        <div className="text-center">
          <span className="tag">Gallery</span>
          <h2 className="mt-2 text-3xl font-black text-navy-900 sm:text-4xl">Our Classes &amp; Programs</h2>
          <p className="mx-auto mt-2 max-w-xl text-slate-600">Tap any picture to view it bigger. Free demo class available for every program.</p>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {posters.map((p, i) => (
            <li key={p.src}>
              <button onClick={() => setIdx(i)} aria-label={`View: ${p.alt}`}
                className="group relative block w-full overflow-hidden rounded-2xl bg-slate-100 shadow-card ring-1 ring-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <Image src={p.src} alt={p.alt} width={618} height={618} loading="lazy"
                  sizes="(max-width:640px) 48vw, (max-width:1024px) 48vw, 380px"
                  className="aspect-square h-auto w-full object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-navy-900/50 via-transparent to-transparent p-3 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                  <ZoomIn className="h-6 w-6 text-white" aria-hidden />
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-8 text-center">
          <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <Facebook className="h-5 w-5" aria-hidden /> More on our Facebook page
          </a>
        </div>
      </div>

      {idx !== null && (
        <div role="dialog" aria-modal="true" aria-label="Image viewer" onClick={close}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4">
          <button onClick={close} aria-label="Close" className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25">
            <X />
          </button>
          <button onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous image"
            className="absolute left-2 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 sm:left-6">
            <ChevronLeft />
          </button>
          <Image src={posters[idx].src} alt={posters[idx].alt} width={618} height={618} onClick={(e) => e.stopPropagation()}
            className="max-h-[85dvh] w-auto max-w-[86vw] rounded-xl object-contain shadow-2xl" />
          <button onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next image"
            className="absolute right-2 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 sm:right-6">
            <ChevronRight />
          </button>
        </div>
      )}
    </section>
  );
}
