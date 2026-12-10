import Link from "next/link";
import { brand } from "@/lib/brand";
import { Section, SectionHeader } from "@/components/ui/Section";

const highlights = [
  { value: "24h", label: "SAC todos os dias" },
  { value: "1×", label: "Ponto por real na rede" },
  { value: "2 em 1", label: "Supermercado + atacado" },
];

export function HomeStory() {
  return (
    <Section id="historia" aria-label="Nossa história" className="bg-white">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <SectionHeader
              eyebrow="Nossa história"
              title="Do corredor do dia a dia ao volume do atacado"
              description={brand.tagline}
            />
            <p className="mt-6 max-w-xl leading-relaxed text-dahora-slate">
              A Dahora nasceu para quem compra com critério: famílias, comerciantes e quem
              busca preço justo sem abrir mão de variedade. Unimos a praticidade do varejo à
              força do atacado — com cartão digital, pontos e atendimento humano quando você
              precisar.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/dahora-card" className="btn-primary btn-stack-mobile sm:w-auto">
                Conhecer o Dahora Card
              </Link>
              <Link href="/#cadastro" className="btn-secondary btn-stack-mobile sm:w-auto">
                Solicitar meu cartão
              </Link>
            </div>
          </div>

          <div className="home-story-panel card-surface rounded-[var(--radius-card,1.5rem)] p-8 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-dahora-forest">
              Por que existimos
            </p>
            <p className="font-display mt-4 text-2xl font-semibold leading-snug text-dahora-ink">
              {brand.slogan}
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {highlights.map((item) => (
                <li
                  key={item.label}
                  className="rounded-xl border border-dahora-line/80 bg-dahora-cream/60 px-4 py-3"
                >
                  <p className="font-display text-2xl font-semibold text-dahora-forest">{item.value}</p>
                  <p className="mt-1 text-sm text-dahora-slate">{item.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}