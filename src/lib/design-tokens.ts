/**
 * Tokens de design Dahora — paleta quente (laranja âmbar + creme),
 * alinhada ao mark/logo e ao varejo/atacado brasileiro.
 * Mantém os nomes legados `dahora-*` no Tailwind para compatibilidade.
 */
export const colors = {
  ink: "#1c1210",
  primary: "#c2410c",
  primaryHover: "#9a3412",
  accent: "#ea580c",
  highlight: "#fbbf24",
  amber: "#f59e0b",
  mist: "#fff3e8",
  cream: "#fff8f2",
  sand: "#f3e6d8",
  coral: "#e11d48",
  slate: "#6b564c",
  line: "#f0d5c0",
  markGold: "#f6e7a8",
} as const;

export const gradients = {
  brand:
    "linear-gradient(145deg, #c2410c 0%, #ea580c 45%, #f59e0b 100%)",
  brandSoft:
    "linear-gradient(135deg, #7f1d1d, #c2410c 45%, #ea580c 78%, #f59e0b)",
  mesh:
    "radial-gradient(ellipse 80% 60% at 10% 20%, rgba(251, 191, 36, 0.32), transparent 55%), radial-gradient(ellipse 70% 50% at 90% 10%, rgba(234, 88, 12, 0.2), transparent 50%), linear-gradient(165deg, #fff8f2 0%, #ffefe3 45%, #f3e6d8 100%)",
} as const;

export const radii = {
  card: "clamp(1.25rem, 4vw, 2rem)",
  pill: "9999px",
  logo: "1rem",
} as const;

export const motion = {
  fast: "150ms",
  base: "200ms",
  slow: "400ms",
} as const;