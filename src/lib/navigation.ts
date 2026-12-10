export type NavItem = {
  href: string;
  label: string;
  /** Rótulo curto no menu mobile */
  shortLabel?: string;
};

/** Links principais — mesma ordem em desktop e mobile */
export const primaryNav: NavItem[] = [
  { href: "/#historia", label: "Nossa História", shortLabel: "História" },
  { href: "/#beneficios", label: "Vantagens", shortLabel: "Vantagens" },
  { href: "/dahora-card", label: "Dahora Card" },
  { href: "/dahora-club", label: "Dahora Club" },
  { href: "/#faq", label: "FAQ" },
];

export const headerActions = {
  cadastro: { href: "/#cadastro", label: "Cadastrar" },
  areaCliente: { href: "/area-cliente", label: "Área do Cliente" },
} as const;

export const supportNav: NavItem[] = [
  { href: "/sac", label: "SAC 24h" },
  { href: "/tire-sua-duvida", label: "Tire sua dúvida" },
];

/** Compatível com footer legado */
export const footerNav: NavItem[] = [
  { href: "/#historia", label: "Nossa História" },
  { href: "/#app-download", label: "Baixar app" },
  { href: "/#faq", label: "FAQ" },
  { href: "/dahora-card", label: "Dahora Card" },
  { href: "/dahora-club", label: "Dahora Club" },
];