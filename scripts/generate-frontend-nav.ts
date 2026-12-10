/**
 * Gera frontend/js/navigation.generated.js a partir de src/lib/navigation.ts
 * e normaliza os headers/footers dos HTML estáticos.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  footerNav,
  headerActions,
  primaryNav,
  supportNav,
} from "../src/lib/navigation";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const frontendDir = path.join(root, "frontend");
const outJs = path.join(frontendDir, "js", "navigation.generated.js");
const generatedAt = new Date().toISOString();

const payload = {
  generatedAt,
  primaryNav,
  headerActions,
  supportNav,
  footerNav,
};

const js = `/** Gerado automaticamente — npm run generate:frontend-nav */
window.DAHORA_NAV = ${JSON.stringify(payload, null, 2)};
`;

fs.mkdirSync(path.dirname(outJs), { recursive: true });
fs.writeFileSync(outJs, js, "utf8");
console.log("OK", path.relative(root, outJs));

const htmlFiles = [
  "index.html",
  "area-cliente.html",
  "cookies.html",
  "dahora-card.html",
  "dahora-club.html",
  "privacidade.html",
  "sac.html",
  "tire-sua-duvida.html",
  "faq.html",
];

const navDesktop =
  '<nav class="nav-desktop" aria-label="Principal" data-nav-desktop></nav>';
const navMobile = `<div class="nav-mobile" id="menu-mobile" data-menu-panel>
          <div class="container" data-nav-mobile-root></div>
        </div>`;

const headerActionsHtml = `<div class="header-actions" data-nav-header-actions>
            <a class="btn btn-secondary" data-nav-action="cadastro">Cadastrar</a>
            <a class="btn btn-primary" data-nav-action="areaCliente">Área do Cliente</a>
          </div>`;

const navScriptTag = `<script src="js/navigation.generated.js?v=${encodeURIComponent(generatedAt)}"></script>`;

function patchHtml(filePath: string) {
  let html = fs.readFileSync(filePath, "utf8");
  let changed = false;

  if (!html.includes("data-nav-desktop")) {
    const replaced = html.replace(/<nav class="nav-desktop"[\s\S]*?<\/nav>/, navDesktop);
    if (replaced !== html) {
      html = replaced;
      changed = true;
    }
  }

  if (!html.includes("data-nav-mobile-root")) {
    const replaced = html.replace(
      /<div class="nav-mobile"[^>]*data-menu-panel[^>]*>[\s\S]*?<\/div>\s*(?=<\/header>)/,
      `${navMobile}\n        `
    );
    if (replaced !== html) {
      html = replaced;
      changed = true;
    }
  }

  if (!html.includes("data-nav-header-actions")) {
    const replaced = html.replace(
      /<div class="header-actions">[\s\S]*?<\/div>/,
      headerActionsHtml
    );
    if (replaced !== html) {
      html = replaced;
      changed = true;
    }
  }

  if (html.includes("<h2>Navegação</h2>") && !html.includes("data-nav-footer")) {
    const replaced = html.replace(
      /<h2>Navegação<\/h2>\s*<ul>[\s\S]*?<\/ul>/,
      "<h2>Navegação</h2>\n            <ul data-nav-footer></ul>"
    );
    if (replaced !== html) {
      html = replaced;
      changed = true;
    }
  }

  if (!html.includes("navigation.generated.js")) {
    html = html.replace(
      /<script src="js\/script\.js/,
      `${navScriptTag}\n    <script src="js/script.js`
    );
    changed = true;
  } else {
    html = html.replace(
      /<script src="js\/navigation\.generated\.js[^"]*"><\/script>/,
      navScriptTag
    );
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(filePath, html, "utf8");
    console.log("  patched", path.relative(root, filePath));
  }
}

for (const file of htmlFiles) {
  const full = path.join(frontendDir, file);
  if (fs.existsSync(full)) patchHtml(full);
}

const indexPath = path.join(frontendDir, "index.html");
if (fs.existsSync(indexPath)) {
  let index = fs.readFileSync(indexPath, "utf8");
  if (!index.includes('id="beneficios"')) {
    index = index.replace(
      '<section class="section section-white" aria-label="Por que Dahora">',
      '<section class="section section-white" id="beneficios" aria-label="Por que Dahora">'
    );
  }
  if (!index.includes('id="historia"')) {
    index = index.replace(
      '<section class="hero">',
      '<section class="hero" id="historia">'
    );
  }
  fs.writeFileSync(indexPath, index, "utf8");
  console.log("  anchors", "index.html (#historia, #beneficios)");
}

console.log("Navegação estática sincronizada com src/lib/navigation.ts");