# Design system — Dahora Atacadista

## Posicionamento visual

Marca **quente e confiável**: laranja atacado (`#c2410c` → `#ea580c` → `#f59e0b`), fundos creme (`#fff8f2`) e tipografia **Outfit** (UI) + **Fraunces** (títulos). O ícone folha/chama no logo permanece como âncora — não substituir por paleta fria ou neutra corporativa.

## Tokens

| Token Tailwind | Hex | Uso |
|----------------|-----|-----|
| `dahora-forest` | `#c2410c` | Primária (CTA, links ativos) |
| `dahora-leaf` | `#ea580c` | Hover / ênfase |
| `dahora-mint` | `#fbbf24` | Destaques, selo hero |
| `dahora-ink` | `#1c1210` | Texto principal |
| `dahora-slate` | `#6b564c` | Texto secundário |
| `dahora-cream` / `mist` | creme | Fundos |

Código-fonte: `src/lib/design-tokens.ts` e `@theme` em `src/styles/globals.css`.

## Arquitetura de UI (Next.js)

```
src/components/
  layout/          # SiteShell, Header, Footer, navigation/*
  home/            # Seções modulares da landing
  ui/              # Section, PageHero, primitivos
src/lib/
  brand.ts         # Nome, slogan, contatos
  navigation.ts    # Menus desktop/mobile/footer
```

## Navegação

- **Desktop (≥1280px):** links em `primaryNav` + CTA Cadastrar / Área do Cliente.
- **Mobile:** drawer com backdrop, bloqueio de scroll e grupos Explorar / Atendimento.
- **Footer:** `footerNav` + blocos SAC e Dahora Card.

## Frontend estático (`frontend/`)

A navegação é **gerada** a partir do mesmo `src/lib/navigation.ts`:

```bash
npm run generate:frontend-nav
```

Gera `frontend/js/navigation.generated.js` e monta menus via `initSyncedNav()` em `frontend/js/script.js`. O `npm run build` e o deploy do GitHub Pages rodam o gerador automaticamente.

## Verificação (Playwright)

```bash
npm run db:up && npm run db:setup   # banco para cadastro/login
npm run test:e2e
npm run test:e2e:ui                 # modo interativo
npm run test:e2e:ci                 # build produção + E2E (como no CI)
```

Testes em `e2e/`: home, navegação, **cadastro + login com PostgreSQL** (`auth-cadastro.spec.ts`).