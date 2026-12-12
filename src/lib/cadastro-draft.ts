export const HERO_CADASTRO_DRAFT_KEY = "dahora-hero-cadastro-draft";
export const HERO_CADASTRO_DRAFT_EVENT = "dahora-hero-cadastro-draft";

export type HeroCadastroDraft = {
  nomeCompleto: string;
  telefone: string;
  email: string;
};

export function readHeroCadastroDraft(): HeroCadastroDraft | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(HERO_CADASTRO_DRAFT_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(HERO_CADASTRO_DRAFT_KEY);
    const parsed = JSON.parse(raw) as Partial<HeroCadastroDraft>;
    if (
      typeof parsed.nomeCompleto !== "string" ||
      typeof parsed.telefone !== "string" ||
      typeof parsed.email !== "string"
    ) {
      return null;
    }
    return {
      nomeCompleto: parsed.nomeCompleto,
      telefone: parsed.telefone,
      email: parsed.email,
    };
  } catch {
    return null;
  }
}

export function saveHeroCadastroDraft(draft: HeroCadastroDraft) {
  sessionStorage.setItem(HERO_CADASTRO_DRAFT_KEY, JSON.stringify(draft));
}