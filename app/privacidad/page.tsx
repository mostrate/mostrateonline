import type { Metadata } from "next";
import Ambient from "@/components/landing/Ambient";
import Footer from "@/components/landing/Footer";
import Nav from "@/components/landing/Nav";
import SectionHeader from "@/components/landing/SectionHeader";
import WhatsAppFloat from "@/components/landing/WhatsAppFloat";
import { privacidad } from "@/lib/config";

const title = "Aviso de privacidad | Mostrate";
const description = "Cómo tratamos los datos que nos enviás por el formulario de contacto de Mostrate.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: privacidad.path },
  openGraph: {
    title,
    description,
    url: privacidad.path,
    locale: "es_AR",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Mostrate: páginas web para negocios" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function PrivacidadPage() {
  return (
    <>
      <Ambient />
      <Nav />
      <main className="pt-16">
        <article className="mx-auto max-w-shell px-[clamp(20px,4vw,60px)] py-[clamp(64px,8vw,112px)]">
          <SectionHeader as="h1" label={privacidad.label} title={privacidad.title} />
          <p className="mt-6 text-[0.9rem] text-muted">
            <time dateTime={privacidad.lastUpdated}>{privacidad.lastUpdatedLabel}</time>
          </p>

          <div className="mt-[clamp(36px,5vw,64px)] flex max-w-[720px] flex-col gap-10 border-t border-line pt-[clamp(32px,4vw,48px)]">
            {privacidad.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-syne text-[clamp(1.2rem,1.8vw,1.5rem)] font-bold tracking-[-0.02em]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-4 text-[clamp(1rem,1.2vw,1.08rem)] leading-[1.7] text-muted">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
