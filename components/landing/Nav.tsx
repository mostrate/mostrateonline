"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { nav } from "@/lib/config";
import Logo from "./Logo";
import Button from "./Button";

export default function Nav() {
  const [open, setOpen] = useState(false);

  // Bloquear scroll del body cuando el menú mobile está abierto y marcarlo en
  // `data-menu` para que los elementos flotantes (WhatsAppFloat) se oculten.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) document.body.dataset.menu = "abierto";
    else delete document.body.dataset.menu;
    return () => {
      document.body.style.overflow = "";
      delete document.body.dataset.menu;
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <nav className="fixed inset-x-0 top-0 z-[100] border-b border-line bg-bg/75 backdrop-blur-md">
        <div className="mx-auto flex max-w-shell max-sm:max-w-full items-center justify-between px-[clamp(20px,4vw,60px)] py-4">
          <Link href="/#hero" onClick={close}>
            <Logo className="text-[clamp(1.15rem,1.6vw,1.35rem)]" />
          </Link>

          {/* Links desktop */}
          <ul className="hidden list-none items-center gap-[clamp(12px,1.5vw,24px)] xl:flex">
            {nav.links.map((link, i) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target={link.newTab ? "_blank" : undefined}
                  rel={link.newTab ? "noopener noreferrer" : undefined}
                  className="group whitespace-nowrap text-[1.05rem] font-medium text-content/70 transition-colors hover:text-content"
                >
                  <span className="mr-1 text-[0.78rem] text-accent/80 transition-colors group-hover:text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <Button href={nav.cta.href} size="sm" className="max-xl:!hidden !text-base">
            {nav.cta.label}
          </Button>

          {/* Hamburger */}
          <button
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-[6px] p-1 xl:hidden"
          >
            <span
              className={`block h-0.5 w-[22px] bg-content transition-transform duration-300 ${
                open ? "translate-y-[4px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-[22px] bg-content transition-transform duration-300 ${
                open ? "-translate-y-[4px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Overlay menú mobile. Va debajo del nav (z-90) para que el logo y el
          botón de cerrar sigan visibles. */}
      <div
        inert={!open}
        aria-hidden={!open}
        className={`fixed inset-0 z-[90] flex flex-col overflow-y-auto bg-bg px-[clamp(20px,6vw,48px)] pt-20 pb-8 transition-opacity duration-300 motion-reduce:transition-none xl:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="my-auto">
          <p aria-hidden="true" className="mb-4 flex items-center gap-3 font-dmsans text-[0.65rem] font-bold uppercase tracking-[0.2em] text-accent">
            <span className="h-px w-7 bg-accent" />
            Mostrate
          </p>
          <ul className="list-none border-t border-line">
            {nav.links.map((link, i) => (
              <li
                key={link.href}
                style={{ transitionDelay: open ? `${80 + i * 55}ms` : "0ms" }}
                className={`border-b border-line transition-[opacity,transform] duration-500 motion-reduce:transition-none ${
                  open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                }`}
              >
                <a
                  href={link.href}
                  target={link.newTab ? "_blank" : undefined}
                  rel={link.newTab ? "noopener noreferrer" : undefined}
                  onClick={close}
                  className="group flex min-h-14 items-center gap-4 py-3 font-syne text-[clamp(1.35rem,5.3vw,2rem)] font-extrabold leading-[1.15] tracking-[-0.04em] text-content transition-colors hover:text-accent"
                >
                  <span className="w-6 flex-shrink-0 font-inter text-[0.75rem] font-medium tracking-normal text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">{link.label}</span>
                  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-1 motion-reduce:transition-none">
                    <path d="M3 10h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
          <Button href={nav.cta.href} onClick={close} full className="mt-8">
            {nav.cta.label}
          </Button>
        </div>
      </div>
    </>
  );
}
