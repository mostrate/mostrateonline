"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { comoTrabajamos, templates } from "@/lib/config";

const TRANSPARENT_PIXEL = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";

export default function MobileBuildStory() {
  const steps = useRef<HTMLOListElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { props } = getImageProps({
    src: "/previews/profesional.webp?v=20261028", alt: "", fill: true,
    sizes: "(max-width: 767px) 35vw, 1px", quality: 75,
  });

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 767px)");
    const items = steps.current?.querySelectorAll<HTMLElement>("[data-step]");
    if (!items?.length) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!mobile.matches) return;
      const readingLine = preview.current?.getBoundingClientRect().top ?? 96;
      let current = 0;
      items.forEach((item, index) => {
        if (item.getBoundingClientRect().top <= readingLine) current = index;
      });
      setActive(current);
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="mt-10 grid grid-cols-[minmax(86px,29%)_minmax(0,1fr)] items-start gap-5 border-t border-line md:mt-[clamp(40px,5vw,64px)] md:block">
      <ol ref={steps} className="col-start-2 row-start-1 min-w-0 list-none md:grid md:grid-cols-4">
        {comoTrabajamos.items.map((item, index) => (
          <li key={item.number} data-step={index} className={`min-h-[180px] border-b border-line py-7 md:min-h-0 md:border-b-0 md:px-6 md:py-0 ${index ? "md:border-l" : "md:pl-0"}`}>
            <span className="font-syne text-sm font-extrabold text-accent">{item.number}<span className="md:hidden"> / 04</span></span>
            <h3 className="mt-3 font-syne text-[clamp(1.25rem,5.3vw,1.8rem)] font-bold leading-tight tracking-[-0.03em] md:mt-5 md:text-[clamp(1.25rem,1.8vw,1.7rem)] md:tracking-[-0.02em]">{item.title}</h3>
            <p className="mt-3 text-[0.92rem] leading-[1.65] text-muted md:max-w-[260px] md:text-[0.95rem] md:leading-[1.7]">{item.desc}</p>
          </li>
        ))}
      </ol>
      <div ref={preview} aria-hidden="true" className="sticky top-24 col-start-1 row-start-1 mt-7 min-w-0 md:hidden">
        <div className="overflow-hidden rounded-lg border border-white/20 bg-[#202124] shadow-[0_18px_45px_-20px_rgba(0,0,0,0.9)]">
          <div className="flex h-6 items-center gap-1 px-2">
            <span className="h-1 w-1 rounded-full bg-[#ff5f57]" /><span className="h-1 w-1 rounded-full bg-[#febc2e]" /><span className="h-1 w-1 rounded-full bg-[#28c840]" />
            <span className="ml-1 min-w-0 flex-1 truncate rounded-full bg-white/15 px-1 text-center text-[6px] leading-3 text-white/90">
              {active === 3 ? templates.items[0].previewAddress : "\u00a0"}
            </span>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-[#f5f4f0]">
            <picture>
              <source media="(max-width: 767px)" srcSet={props.srcSet ?? props.src} sizes={props.sizes} />
              <img src={TRANSPARENT_PIXEL} alt="" loading="lazy" className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 motion-reduce:transition-none ${active >= 1 ? "opacity-100" : "opacity-0"}`} />
            </picture>
            <span className={`absolute bottom-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-sm font-bold text-white shadow-md transition-all duration-500 motion-reduce:transition-none ${active === 2 ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}>✓</span>
          </div>
          <div className="flex gap-1 px-2 py-2">
            {comoTrabajamos.items.map((step, index) => <span key={step.number} className={`h-1 flex-1 rounded-full transition-colors motion-reduce:transition-none ${index <= active ? "bg-accent" : "bg-white/20"}`} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
