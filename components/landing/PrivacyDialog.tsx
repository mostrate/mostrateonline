"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { privacidad } from "@/lib/config";
import { labelClass } from "./SectionHeader";

type Props = {
  /** Texto del link que abre el aviso. */
  label: string;
  className?: string;
};

/**
 * Link que abre el aviso de privacidad en un modal (`<dialog>` nativo: foco
 * atrapado, Escape para cerrar y el resto de la página inerte).
 */
export default function PrivacyDialog({ label, className = "" }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  // El <dialog> se monta en <body> con un portal: dentro de un <p> (la leyenda del
  // formulario) sería HTML inválido y rompería la hidratación.
  const [mounted, setMounted] = useState(false);
  const titleId = useId();

  useEffect(() => setMounted(true), []);

  // Sin scroll de fondo mientras el aviso está abierto.
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = overflow;
    };
  }, [open]);

  function show() {
    ref.current?.showModal();
    setOpen(true);
  }

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        className={`cursor-pointer transition-colors hover:text-accent ${className}`}
      >
        {label}
      </button>

      {mounted && createPortal(
      <dialog
        ref={ref}
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        // Click en el fondo (fuera del contenido) cierra.
        onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
        className="m-auto max-h-[min(85vh,820px)] w-[min(92vw,720px)] overflow-hidden rounded-2xl border border-line bg-surface p-0 text-content shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] backdrop:bg-[rgba(7,8,12,0.75)] backdrop:backdrop-blur-sm"
      >
        <div className="flex max-h-[inherit] flex-col">
          <header className="flex items-start justify-between gap-6 border-b border-line px-[clamp(20px,4vw,40px)] pt-[clamp(24px,4vw,36px)] pb-6">
            <div>
              <span className={`${labelClass} mb-3`}>
                <span className="h-px w-6 bg-accent" />
                {privacidad.label}
              </span>
              <h2 id={titleId} className="font-syne text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold leading-[1.05] tracking-[-0.04em]">
                {privacidad.title}
              </h2>
              <p className="mt-3 text-[0.85rem] text-muted">
                <time dateTime={privacidad.lastUpdated}>{privacidad.lastUpdatedLabel}</time>
              </p>
            </div>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label={privacidad.closeLabel}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-content focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </header>

          <div className="flex flex-col gap-8 overflow-y-auto overscroll-contain [scrollbar-color:rgba(240,238,233,0.18)_transparent] [scrollbar-width:thin] px-[clamp(20px,4vw,40px)] py-8">
            {privacidad.sections.map((section) => (
              <section key={section.heading}>
                <h3 className="font-syne text-[1.1rem] font-bold tracking-[-0.02em]">{section.heading}</h3>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3 text-[0.98rem] leading-[1.7] text-muted">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </dialog>,
      document.body,
      )}
    </>
  );
}
