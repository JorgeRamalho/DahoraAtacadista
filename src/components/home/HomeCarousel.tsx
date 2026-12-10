"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { brand } from "@/lib/brand";

const slides = [
  {
    src: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=2000&q=80",
    alt: "Corredor de atacado com carrinhos e prateleiras altas",
    caption: "Corredores amplos de atacado",
  },
  {
    src: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=2000&q=80",
    alt: "Prateleiras de produtos em estoque de supermercado",
    caption: "Estoque organizado para o seu negócio",
  },
  {
    src: "https://images.unsplash.com/photo-1534723452862-4c874018d66d?auto=format&fit=crop&w=2000&q=80",
    alt: "Pessoa escolhendo frutas e verduras frescas",
    caption: "Clientes escolhendo com tranquilidade",
  },
  {
    src: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=2000&q=80",
    alt: "Corredor de supermercado com produtos frescos",
    caption: "Experiência completa no varejo",
  },
  {
    src: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&w=2000&q=80",
    alt: "Pessoas fazendo compras em supermercado",
    caption: "Movimento real nas lojas Dahora",
  },
  {
    src: "https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?auto=format&fit=crop&w=2000&q=80",
    alt: "Interior de loja com produtos e clientes circulando",
    caption: "Do atacado ao dia a dia",
  },
];

export function HomeCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const goTo = (next: number) => {
    setIndex((next + slides.length) % slides.length);
  };

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [paused]);

  useEffect(() => {
    const next = slides[(index + 1) % slides.length];
    if (!next) return;
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "image";
    link.href = next.src;
    document.head.appendChild(link);
    return () => {
      link.remove();
    };
  }, [index]);

  return (
    <section
      className="relative overflow-hidden bg-dahora-ink"
      id="inicio"
      aria-roledescription="carousel"
      aria-label="Imagens das lojas Dahora"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setPaused(false);
        }
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current == null) return;
        const delta = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(delta) > 50) {
          goTo(index + (delta < 0 ? 1 : -1));
        }
        touchStartX.current = null;
      }}
    >
      <div className="pointer-events-none absolute inset-0 z-[8] flex flex-col justify-end">
        <div className="container-page pb-24 pt-16 md:pb-28 md:pt-20">
          <div className="pointer-events-auto max-w-2xl animate-rise">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-dahora-mint">
              Rede de supermercados &amp; atacado
            </p>
            <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl">
              {brand.name}
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/88 md:text-lg">
              {brand.slogan}
            </p>
            <div className="mt-7 flex w-full max-w-md flex-col gap-3 sm:flex-row">
              <Link href="/#cadastro" className="btn-primary btn-stack-mobile sm:w-auto">
                Solicitar Dahora Card
              </Link>
              <Link
                href="/area-cliente"
                className="btn-stack-mobile inline-flex min-h-11 items-center justify-center rounded-full border border-white/35 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20 sm:w-auto"
              >
                Área do Cliente
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="relative h-[var(--carousel-height)] w-full">
        {slides.map((slide, i) => (
          <figure
            key={slide.src}
            className={`absolute inset-0 m-0 transition-opacity duration-700 ease-out ${
              i === index ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            aria-hidden={i !== index}
          >
            {i === index ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={slide.src}
                alt={slide.alt}
                className="h-full w-full object-cover"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            ) : (
              <div
                className="h-full w-full bg-dahora-ink"
                aria-hidden="true"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1c1210]/75 via-[#1c1210]/20 to-transparent" />
            <figcaption className="absolute bottom-5 left-0 right-0 px-4 text-center md:bottom-8">
              <span className="inline-block rounded-full bg-black/35 px-4 py-2 text-sm font-medium text-white backdrop-blur-md md:text-base">
                {slide.caption}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <button
        type="button"
        className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/35 text-white backdrop-blur-md transition hover:bg-black/55 md:left-5"
        aria-label="Imagem anterior"
        onClick={() => goTo(index - 1)}
      >
        ‹
      </button>
      <button
        type="button"
        className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/35 text-white backdrop-blur-md transition hover:bg-black/55 md:right-5"
        aria-label="Próxima imagem"
        onClick={() => goTo(index + 1)}
      >
        ›
      </button>

      <div className="absolute bottom-3 left-0 right-0 z-10 flex justify-center gap-2 md:bottom-4">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            className={`h-2.5 rounded-full transition-all ${
              i === index ? "w-7 bg-dahora-amber" : "w-2.5 bg-white/55 hover:bg-white/80"
            }`}
            aria-label={`Ir para slide ${i + 1}: ${slide.caption}`}
            aria-current={i === index}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </section>
  );
}
