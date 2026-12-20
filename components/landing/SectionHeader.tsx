type Props = {
  label: string;
  /** Título: string simple o array de líneas (en desktop se separan con <br/>) */
  title: string | string[];
  subtitle?: string;
  subtitleClassName?: string;
  className?: string;
  as?: "h1" | "h2";
};

export const labelClass =
  "inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-accent";

export const titleClass =
  "max-w-full text-balance font-syne text-[clamp(1.65rem,7.2vw,2rem)] font-extrabold leading-[1.08] tracking-[-0.04em] sm:text-[clamp(2rem,3.6vw,3.6rem)] sm:leading-[1]";

/** Rótulo + título grande + bajada. Cada sección decide cómo lo compone. */
export default function SectionHeader({ label, title, subtitle, subtitleClassName = "max-w-[440px]", className = "", as: Heading = "h2" }: Props) {
  const lines = Array.isArray(title) ? title : [title];
  return (
    <div className={className}>
      <span className={`${labelClass} mb-5`}>
        <span className="h-px w-6 bg-accent" />
        {label}
      </span>
      <Heading className={titleClass}>
        {lines.map((line, i) => (
          <span key={i}>
            {line}
            {i < lines.length - 1 && (
              <>
                {" "}
                <br className="max-sm:hidden" />
              </>
            )}
          </span>
        ))}
      </Heading>
      {subtitle && (
        <p className={`mt-6 ${subtitleClassName} text-[clamp(0.95rem,1.2vw,1.05rem)] leading-[1.7] text-muted`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
