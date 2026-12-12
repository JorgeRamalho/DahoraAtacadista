/**
 * Gera frontend/js/navigation.generated.js a partir de src/lib/navigation.ts
 * e normaliza os headers/footers dos HTML estáticos.
 */
import crypto from "node:crypto";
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

const navPayload = {
  primaryNav,
  headerActions,
  supportNav,
  footerNav,
};

const payloadJson = JSON.stringify(navPayload, null, 2);
const contentHash = crypto.createHash("sha256").update(payloadJson).digest("hex").slice(0, 12);

const js = `/** Gerado automaticamente — npm run generate:frontend-nav */
window.DAHORA_NAV = ${payloadJson};
`;

fs.mkdirSync(path.dirname(outJs), { recursive: true });
const prevJs = fs.existsSync(outJs) ? fs.readFileSync(outJs, "utf8") : "";
if (prevJs !== js) {
  fs.writeFileSync(outJs, js, "utf8");
  console.log("OK", path.relative(root, outJs));
} else {
  console.log("OK (navigation.generated.js inalterado)", path.relative(root, outJs));
}

const htmlFiles = [
  "index.html",
  "area-cliente.html",
  "cookies.html",
  "dahora-card.html",
  "dahora-club.html",
  "privacidade.html",
  "sac.html",
  "tire-sua-duvida.html",
];

const navDesktop =
  '<nav class="nav-desktop" aria-label="Principal" data-nav-desktop></nav>';
const navMobile = `<div class="nav-mobile" id="menu-mobile" data-menu-panel>
          <div class="container" data-nav-mobile-root></div>
        </div>`;

const headerActionsHtml = `<div class="header-actions" data-nav-header-actions>
            <a class="btn btn-primary" data-nav-action="areaCliente">Entrar</a>
          </div>`;

const navScriptTag = `<script src="js/navigation.generated.js?v=${contentHash}"></script>`;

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
  } else {
    const replaced = html.replace(
      /<div class="header-actions" data-nav-header-actions>[\s\S]*?<\/div>/,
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
    const withNavScript = html.replace(
      /<script src="js\/script\.js/,
      `${navScriptTag}\n    <script src="js/script.js`
    );
    if (withNavScript !== html) {
      html = withNavScript;
      changed = true;
    }
  } else {
    const updated = html.replace(
      /<script src="js\/navigation\.generated\.js[^"]*"><\/script>/,
      navScriptTag
    );
    if (updated !== html) {
      html = updated;
      changed = true;
    }
  }

  if (changed) {
    if (!html.endsWith("\n")) html += "\n";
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
  let anchorsChanged = false;
  if (!index.includes('id="beneficios"')) {
    const withBeneficios = index.replace(
      '<section class="section section-white" aria-label="Por que Dahora">',
      '<section class="section section-white" id="beneficios" aria-label="Por que Dahora">'
    );
    if (withBeneficios !== index) {
      index = withBeneficios;
      anchorsChanged = true;
    }
  }
  if (!index.includes('id="historia"')) {
    const historiaMarker = '<section class="section section-white home-story"';
    if (index.includes(historiaMarker)) {
      index = index.replace(
        historiaMarker,
        '<section class="section section-white home-story" id="historia"'
      );
      anchorsChanged = true;
    }
  }
  if (!index.includes('id="inicio"') && index.includes('class="store-carousel"')) {
    index = index.replace(
      'class="store-carousel"',
      'class="store-carousel" id="inicio"'
    );
    anchorsChanged = true;
  }
  if (anchorsChanged) {
    if (!index.endsWith("\n")) index += "\n";
    fs.writeFileSync(indexPath, index, "utf8");
    console.log("  anchors", "index.html (#inicio, #historia, #beneficios)");
  }
}

console.log("Navegação estática sincronizada com src/lib/navigation.ts");