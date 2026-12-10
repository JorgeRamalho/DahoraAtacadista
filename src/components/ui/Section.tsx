import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  "aria-label"?: string;
  className?: string;
  children: ReactNode;
};

export function Section({ id, "aria-label": ariaLabel, className = "", children }: SectionProps) {
  return (
    <section id={id} aria-label={ariaLabel} className={`section-pad ${className}`}>
      {children}
    </section>
  );
}

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const centered = align === "center";

  return (
    <header className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-dahora-forest">{eyebrow}</p>
      )}
      <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-dahora-ink md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className={`mt-4 leading-relaxed text-dahora-slate ${centered ? "" : "max-w-xl"}`}>
          {description}
        </p>
      )}
    </header>
  );
}